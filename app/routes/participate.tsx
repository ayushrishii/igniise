import { randomUUID } from "node:crypto";
import {
  data,
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation,
} from "react-router";
import {
  FormError,
  Honeypot,
  SubmitButton,
} from "~/components/form-primitives";
import { AnalyticsEvent } from "~/components/analytics";
import { PageHeader } from "~/components/page-header";
import { parseParticipation } from "~/lib/forms";
import { withPreviewNoindex } from "~/lib/seo";
import { isSameOriginMutation } from "~/lib/security";
import {
  getParticipationDependencies,
  getWorkflowStore,
  isParticipationConfigured,
} from "~/services/providers.server";
import { submitParticipation } from "~/services/participation-workflow";
import { checkRateLimit } from "~/services/rate-limit";
import type { Route } from "./+types/participate";

const categories = [
  ["challenge", "Challenge an assumption"],
  ["variable", "Add a missing variable"],
  ["compare", "Compare notes"],
  ["discuss", "Discuss the work"],
  ["correction", "Request a correction"],
  ["privacy", "Privacy request"],
];

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [
    { title: "Contribute to the work — igniise" },
    {
      name: "description",
      content:
        "Challenge a claim, add a missing variable, compare notes, or discuss research relevant to your work.",
    },
  ]);
}

export function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const requested = url.searchParams.get("type") || "challenge";
  const category = categories.some(([value]) => value === requested)
    ? requested
    : "challenge";
  const context =
    url.searchParams.get("article") ||
    url.searchParams.get("investigation") ||
    url.searchParams.get("claim") ||
    "";
  return {
    startedAt: Date.now(),
    category,
    context: context.slice(0, 200),
    configured: isParticipationConfigured(),
    contactEmail: process.env.PUBLIC_CONTACT_EMAIL || "",
  };
}

export async function action({ request }: Route.ActionArgs) {
  if (!isSameOriginMutation(request))
    return data(
      { message: "Cross-origin submissions are not accepted." },
      { status: 403 },
    );
  const values = Object.fromEntries(await request.formData());
  if (values.website) return data({ status: "sent" as const });
  const startedAt = Number(values.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 500)
    return data(
      { message: "Please review your contribution before sending.", values },
      { status: 400 },
    );
  if (
    !(await checkRateLimit(
      await getWorkflowStore(),
      `participate:${request.headers.get("x-forwarded-for") || "local"}`,
      4,
      60 * 60 * 1000,
    ))
  ) {
    return data(
      {
        message:
          "Too many contributions from this connection. Please try again later.",
      },
      { status: 429 },
    );
  }
  const parsed = parseParticipation(values);
  if (!parsed.success)
    return data(
      { errors: parsed.error.flatten().fieldErrors, values },
      { status: 400 },
    );
  if (!isParticipationConfigured())
    return data(
      {
        message:
          "Participation delivery is not configured in this environment. No message was sent.",
        values,
      },
      { status: 503 },
    );
  try {
    await submitParticipation(parsed.data, {
      ...(await getParticipationDependencies()),
      id: randomUUID(),
    });
    return data({ status: "sent" as const });
  } catch (error) {
    console.error(
      "Participation delivery failed:",
      error instanceof Error ? error.message : "Unknown provider error",
    );
    return data(
      {
        message:
          "The contribution could not be delivered. Please use the email fallback or try again.",
        values,
      },
      { status: 502 },
    );
  }
}

export default function Participate() {
  const state = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const values =
    actionData && "values" in actionData ? actionData.values : undefined;
  const sent =
    actionData && "status" in actionData && actionData.status === "sent";

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Structured participation"
        title="Contribute to the work"
        introduction="Challenge the weakest claim, add practitioner knowledge, compare notes on a related question, or discuss research relevant to a role, transaction, or project."
      />
      <section className="site-container form-page">
        <div className="form-intro">
          <h2>Specific evidence beats generic feedback.</h2>
          <p>
            Identify the claim or context, explain what is missing, and include
            evidence that could correct the work. Do not submit client,
            confidential, or non-public transaction information.
          </p>
          <p>
            Only your name, email, category, context, and message are requested.
            See the{" "}
            <Link to="/privacy" className="inline-link">
              privacy notice
            </Link>
            .
          </p>
          {state.contactEmail && (
            <a className="text-link" href={`mailto:${state.contactEmail}`}>
              Use the email fallback
            </a>
          )}
        </div>
        {sent ? (
          <div className="form-success" role="status" tabIndex={-1}>
            <AnalyticsEvent name="Participation Submitted" />
            <p className="eyebrow">Contribution received</p>
            <h2>Thank you for improving the work.</h2>
            <p>
              Your message was delivered for review. Corrections and material
              thesis changes remain visible in the public record.
            </p>
            <Link to="/research" className="text-link">
              Return to research
            </Link>
          </div>
        ) : (
          <Form
            method="post"
            action={`/participate?type=${state.category}`}
            className="editorial-form"
            aria-labelledby="participation-form-title"
          >
            <h2 id="participation-form-title">Your contribution</h2>
            <FormError
              message={
                actionData && "message" in actionData
                  ? actionData.message
                  : undefined
              }
              errors={
                actionData && "errors" in actionData
                  ? actionData.errors
                  : undefined
              }
            />
            {!state.configured && (
              <p className="configuration-note">
                Local setup incomplete: message delivery is unavailable until
                Resend and the recipient address are configured.
              </p>
            )}
            <div className="field">
              <label htmlFor="category">Contribution type</label>
              <select
                id="category"
                name="category"
                defaultValue={String(values?.category ?? state.category)}
              >
                {categories.map(([value, label]) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="context">
                Article, investigation, or claim reference
              </label>
              <input
                id="context"
                name="context"
                type="text"
                maxLength={200}
                defaultValue={String(values?.context ?? state.context)}
                aria-describedby="context-help"
              />
              <span id="context-help">
                Use a slug or claim ID such as C-001, when relevant.
              </span>
            </div>
            <div className="field">
              <label htmlFor="name">
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                defaultValue={String(values?.name ?? "")}
              />
            </div>
            <div className="field">
              <label htmlFor="email">
                Email address <span aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={320}
                defaultValue={String(values?.email ?? "")}
              />
            </div>
            <div className="field">
              <label htmlFor="message">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                minLength={20}
                maxLength={5000}
                rows={8}
                defaultValue={String(values?.message ?? "")}
                aria-describedby="message-help"
              />
              <span id="message-help">
                20–5,000 characters. Include the evidence or decision context
                that makes this actionable.
              </span>
            </div>
            <Honeypot />
            <input type="hidden" name="startedAt" value={state.startedAt} />
            <SubmitButton pending={navigation.state !== "idle"}>
              Send contribution
            </SubmitButton>
          </Form>
        )}
      </section>
    </main>
  );
}
