import {
  data,
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation,
} from "react-router";
import { FormError, SubmitButton } from "~/components/form-primitives";
import { AnalyticsEvent } from "~/components/analytics";
import { isSameOriginMutation } from "~/lib/security";
import {
  getSubscriptionDependencies,
  isResendConfigured,
} from "~/services/providers.server";
import { confirmSubscription } from "~/services/subscription-workflow";
import type { Route } from "./+types/subscribe.confirm";

export function meta() {
  return [
    { title: "Confirm subscription — igniise" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export function loader({ request }: Route.LoaderArgs) {
  return {
    token: new URL(request.url).searchParams.get("token") || "",
    configured: isResendConfigured(),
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
  if (token.length < 20)
    return data(
      {
        message:
          "Invalid or expired link. Request a new confirmation by subscribing again.",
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
    const result = await confirmSubscription(
      token,
      await getSubscriptionDependencies(),
    );
    return data({
      status: "confirmed" as const,
      manageToken: result.manageToken,
    });
  } catch (error) {
    const message =
      error instanceof Error && error.message === "Invalid or expired link"
        ? "Invalid or expired link. Request a new confirmation by subscribing again."
        : "The provider could not confirm the subscription. Please try the link again.";
    return data({ message }, { status: 400 });
  }
}

export default function ConfirmSubscription() {
  const { token, configured } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const confirmed =
    actionData && "status" in actionData && actionData.status === "confirmed";

  return (
    <main id="main-content" className="site-container form-page-centered">
      {confirmed ? (
        <section className="form-success" role="status">
          <AnalyticsEvent name="Subscription Confirmed" />
          <p className="eyebrow">Subscription confirmed</p>
          <h1>Welcome to igniise.</h1>
          <p>
            Your selected topics are active. A welcome email contains your
            preference and unsubscribe controls.
          </p>
          <Link
            to={`/subscribe/preferences?token=${actionData.manageToken}`}
            className="text-link"
          >
            Manage your preferences
          </Link>
        </section>
      ) : (
        <Form
          method="post"
          className="editorial-form"
          aria-labelledby="confirm-title"
        >
          <p className="eyebrow">Double opt-in</p>
          <h1 id="confirm-title">Confirm your subscription</h1>
          <p>
            Use this action to confirm the email address and editorial
            preferences attached to your link. No contact is changed when this
            page is merely opened.
          </p>
          <FormError
            message={
              actionData && "message" in actionData
                ? actionData.message
                : undefined
            }
          />
          {!configured && (
            <p className="configuration-note">
              Email delivery is not configured in this environment.
            </p>
          )}
          <input type="hidden" name="token" value={token} />
          <SubmitButton pending={navigation.state !== "idle"}>
            Confirm subscription
          </SubmitButton>
        </Form>
      )}
    </main>
  );
}
