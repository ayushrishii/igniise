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
import { PageHeader } from "~/components/page-header";
import { parseSubscription } from "~/lib/forms";
import { withPreviewNoindex } from "~/lib/seo";
import { isSameOriginMutation } from "~/lib/security";
import {
  getSubscriptionDependencies,
  getWorkflowStore,
  isResendConfigured,
} from "~/services/providers.server";
import { checkRateLimit } from "~/services/rate-limit";
import { requestSubscription } from "~/services/subscription-workflow";
import type { Route } from "./+types/subscribe";

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [
    { title: "Subscribe — igniise" },
    {
      name: "description",
      content:
        "Follow active investigations into capital, infrastructure, and ownership. No daily market noise.",
    },
  ]);
}

export function loader() {
  return { startedAt: Date.now(), configured: isResendConfigured() };
}

export async function action({ request }: Route.ActionArgs) {
  if (!isSameOriginMutation(request))
    return data(
      { message: "Cross-origin submissions are not accepted." },
      { status: 403 },
    );
  const values = Object.fromEntries(await request.formData());
  if (values.website) return data({ status: "pending" as const });
  const startedAt = Number(values.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 500) {
    return data(
      { message: "Please review your preferences before submitting.", values },
      { status: 400 },
    );
  }
  if (
    !(await checkRateLimit(
      await getWorkflowStore(),
      `subscribe:${request.headers.get("x-forwarded-for") || "local"}`,
      5,
      60 * 60 * 1000,
    ))
  ) {
    return data(
      { message: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }
  const parsed = parseSubscription(values);
  if (!parsed.success) {
    return data(
      { errors: parsed.error.flatten().fieldErrors, values },
      { status: 400 },
    );
  }
  if (!isResendConfigured()) {
    return data(
      {
        message:
          "Email subscriptions are not configured in this environment. No subscription was created.",
        values,
      },
      { status: 503 },
    );
  }
  try {
    await requestSubscription(parsed.data, await getSubscriptionDependencies());
    return data({ status: "pending" as const });
  } catch (error) {
    console.error(
      "Subscription request failed:",
      error instanceof Error ? error.message : "Unknown provider error",
    );
    return data(
      {
        message:
          "The confirmation email could not be sent. No subscription was confirmed. Please try again.",
        values,
      },
      { status: 502 },
    );
  }
}

export default function Subscribe() {
  const { startedAt, configured } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const pending = navigation.state !== "idle";

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Select your editorial signal"
        title="Subscribe"
        introduction="Follow active investigations into capital, infrastructure, and ownership—and see what changes before the final verdict. No daily market noise."
      />
      <section className="site-container form-page">
        <div className="form-intro">
          <h2>Choose what earns a place in your inbox.</h2>
          <p>
            Updates emphasize what changed, what was learned, what remains
            unresolved, and what happens next. Confirmation is required before
            any contact is subscribed.
          </p>
          <Link to="/privacy" className="text-link">
            Read the privacy notice
          </Link>
        </div>
        {actionData &&
        "status" in actionData &&
        actionData.status === "pending" ? (
          <div className="form-success" role="status" tabIndex={-1}>
            <p className="eyebrow">Check your inbox</p>
            <h2>One more step.</h2>
            <p>
              We sent a confirmation link. Your contact will not be subscribed
              until you confirm. The link expires in 60 minutes.
            </p>
          </div>
        ) : (
          <Form
            method="post"
            action="/subscribe"
            className="editorial-form"
            aria-labelledby="subscribe-form-title"
          >
            <h2 id="subscribe-form-title">Subscription preferences</h2>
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
            {!configured && (
              <p className="configuration-note">
                Local setup incomplete: email delivery is unavailable until the
                Resend environment is configured.
              </p>
            )}
            <div className="field">
              <label htmlFor="email">
                Email address <span aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                autoCapitalize="none"
                spellCheck={false}
                required
                maxLength={320}
                defaultValue={
                  actionData && "values" in actionData
                    ? String(actionData.values?.email ?? "")
                    : ""
                }
                aria-describedby="email-help"
              />
              <span id="email-help">
                Used only for confirmation and your selected updates.
              </span>
            </div>
            <fieldset className="preference-fieldset">
              <legend>
                Content preference <span aria-hidden="true">*</span>
              </legend>
              <label>
                <input
                  type="radio"
                  name="preference"
                  value="research"
                  required
                  defaultChecked={
                    !actionData ||
                    !("values" in actionData) ||
                    actionData.values?.preference === "research"
                  }
                />
                <span>
                  <strong>Research & Investigations</strong>
                  <small>Research memos, thesis changes, and verdicts.</small>
                </span>
              </label>
              <label>
                <input
                  type="radio"
                  name="preference"
                  value="sovereign"
                  defaultChecked={
                    actionData &&
                    "values" in actionData &&
                    actionData.values?.preference === "sovereign"
                  }
                />
                <span>
                  <strong>Sovereign Builder</strong>
                  <small>
                    Essays on judgment, trust, career capital, and ownership.
                  </small>
                </span>
              </label>
              <label>
                <input
                  type="radio"
                  name="preference"
                  value="everything"
                  defaultChecked={
                    actionData &&
                    "values" in actionData &&
                    actionData.values?.preference === "everything"
                  }
                />
                <span>
                  <strong>Everything</strong>
                  <small>
                    Both editorial sections, without duplicated contacts.
                  </small>
                </span>
              </label>
            </fieldset>
            <Honeypot />
            <input type="hidden" name="startedAt" value={startedAt} />
            <SubmitButton pending={pending}>Request subscription</SubmitButton>
          </Form>
        )}
      </section>
    </main>
  );
}
