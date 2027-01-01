import {
  data,
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation,
} from "react-router";
import { FormError, SubmitButton } from "~/components/form-primitives";
import { isSameOriginMutation } from "~/lib/security";
import {
  getSubscriptionDependencies,
  getWorkflowStore,
  isResendConfigured,
} from "~/services/providers.server";
import {
  updateSubscriptionPreferences,
  type TopicSlug,
} from "~/services/subscription-workflow";
import {
  createWorkflowToken,
  readWorkflowToken,
} from "~/services/workflow-tokens.server";
import type { Route } from "./+types/subscribe.preferences";

export function meta() {
  return [
    { title: "Subscription preferences — igniise" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const token = new URL(request.url).searchParams.get("token") || "";
  if (!isResendConfigured())
    return {
      valid: false,
      token,
      configured: false,
      email: "",
      unsubscribeToken: "",
      activeTopics: [] as TopicSlug[],
    };
  const secret = process.env.TOKEN_SECRET!;
  const store = await getWorkflowStore();
  const record = await readWorkflowToken(store, token, "preferences", secret);
  const activeTopics = record
    ? await (
        await getSubscriptionDependencies()
      ).gateway.listTopics(record.email)
    : [];
  return {
    valid: Boolean(record),
    token,
    configured: true,
    email: record?.email || "",
    unsubscribeToken: record
      ? await createWorkflowToken(store, {
          purpose: "unsubscribe",
          email: record.email,
          payload: {},
          secret,
          ttlMinutes: 60 * 24,
        })
      : "",
    activeTopics,
  };
}

export async function action({ request }: Route.ActionArgs) {
  if (!isSameOriginMutation(request))
    return data(
      { message: "Cross-origin submissions are not accepted." },
      { status: 403 },
    );
  const form = await request.formData();
  const token = String(form.get("token") || "");
  const topics = form
    .getAll("topics")
    .filter(
      (topic): topic is TopicSlug =>
        topic === "research" || topic === "sovereign",
    );
  if (topics.length === 0)
    return data(
      {
        message:
          "Select at least one topic, or use the global unsubscribe link.",
      },
      { status: 400 },
    );
  if (!isResendConfigured())
    return data(
      {
        message:
          "Email subscriptions are not configured. No contact was changed.",
      },
      { status: 503 },
    );
  try {
    const result = await updateSubscriptionPreferences(
      token,
      topics,
      await getSubscriptionDependencies(),
    );
    return data({
      status: "updated" as const,
      email: result.email,
      topics: result.topics,
    });
  } catch (error) {
    const message =
      error instanceof Error && error.message === "Invalid or expired link"
        ? "Invalid or expired link. Subscribe again to receive a new management link."
        : "Preferences could not be updated. Please try again.";
    return data({ message }, { status: 400 });
  }
}

export default function SubscriptionPreferences() {
  const state = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  if (actionData && "status" in actionData && actionData.status === "updated") {
    return (
      <main id="main-content" className="site-container form-page-centered">
        <section className="form-success" role="status">
          <p className="eyebrow">Preferences saved</p>
          <h1>Your selection is updated.</h1>
          <p>Active topics: {actionData.topics.join(", ")}.</p>
          <Link to="/" className="text-link">
            Return to igniise
          </Link>
        </section>
      </main>
    );
  }
  if (!state.valid) {
    return (
      <main id="main-content" className="site-container form-page-centered">
        <section className="editorial-form">
          <p className="eyebrow">Manage subscription</p>
          <h1>Link unavailable</h1>
          <p>
            {state.configured
              ? "This management link is invalid, used, or expired."
              : "Email subscriptions are not configured in this environment."}
          </p>
          <Link to="/subscribe" className="text-link">
            Return to subscription preferences
          </Link>
        </section>
      </main>
    );
  }
  return (
    <main id="main-content" className="site-container form-page-centered">
      <Form
        method="post"
        className="editorial-form"
        aria-labelledby="preferences-title"
      >
        <p className="eyebrow">Manage subscription</p>
        <h1 id="preferences-title">Editorial preferences</h1>
        <p>
          Choose one or both topics for {state.email}. Saving uses this
          single-use link.
        </p>
        <FormError
          message={
            actionData && "message" in actionData
              ? actionData.message
              : undefined
          }
        />
        <fieldset className="preference-fieldset">
          <legend>Active topics</legend>
          <label>
            <input
              type="checkbox"
              name="topics"
              value="research"
              defaultChecked={state.activeTopics.includes("research")}
            />
            <span>
              <strong>Research & Investigations</strong>
            </span>
          </label>
          <label>
            <input
              type="checkbox"
              name="topics"
              value="sovereign"
              defaultChecked={state.activeTopics.includes("sovereign")}
            />
            <span>
              <strong>Sovereign Builder</strong>
            </span>
          </label>
        </fieldset>
        <input type="hidden" name="token" value={state.token} />
        <SubmitButton pending={navigation.state !== "idle"}>
          Save preferences
        </SubmitButton>
        <Link
          to={`/subscribe/unsubscribe?token=${state.unsubscribeToken}`}
          className="danger-link"
        >
          Unsubscribe from everything
        </Link>
      </Form>
    </main>
  );
}
