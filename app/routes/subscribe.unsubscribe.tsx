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
  isResendConfigured,
} from "~/services/providers.server";
import { unsubscribeSubscription } from "~/services/subscription-workflow";
import type { Route } from "./+types/subscribe.unsubscribe";

export function meta() {
  return [
    { title: "Unsubscribe — igniise" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export function loader({ request }: Route.LoaderArgs) {
  return { token: new URL(request.url).searchParams.get("token") || "" };
}

export async function action({ request }: Route.ActionArgs) {
  if (!isSameOriginMutation(request))
    return data(
      { message: "Cross-origin submissions are not accepted." },
      { status: 403 },
    );
  const token = String((await request.formData()).get("token") || "");
  if (token.length < 20)
    return data({ message: "Invalid or expired link." }, { status: 400 });
  if (!isResendConfigured())
    return data(
      {
        message:
          "Email subscriptions are not configured. No contact was changed.",
      },
      { status: 503 },
    );
  try {
    await unsubscribeSubscription(token, await getSubscriptionDependencies());
    return data({ status: "unsubscribed" as const });
  } catch (error) {
    const message =
      error instanceof Error && error.message === "Invalid or expired link"
        ? "Invalid or expired link."
        : "The provider could not process the request. Please try again.";
    return data({ message }, { status: 400 });
  }
}

export default function Unsubscribe() {
  const { token } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const unsubscribed =
    actionData &&
    "status" in actionData &&
    actionData.status === "unsubscribed";
  return (
    <main id="main-content" className="site-container form-page-centered">
      {unsubscribed ? (
        <section className="form-success" role="status">
          <p className="eyebrow">Unsubscribed</p>
          <h1>You will receive no further igniise broadcasts.</h1>
          <p>
            This global opt-out does not delete your participation messages or
            prevent you from choosing to subscribe again later.
          </p>
          <Link to="/" className="text-link">
            Return to igniise
          </Link>
        </section>
      ) : (
        <Form method="post" className="editorial-form">
          <p className="eyebrow">Global opt-out</p>
          <h1>Unsubscribe from everything</h1>
          <p>
            Confirm this action to opt out of every igniise email topic. Nothing
            changes when this page is opened.
          </p>
          <FormError
            message={
              actionData && "message" in actionData
                ? actionData.message
                : undefined
            }
          />
          <input type="hidden" name="token" value={token} />
          <SubmitButton pending={navigation.state !== "idle"}>
            Unsubscribe from all topics
          </SubmitButton>
        </Form>
      )}
    </main>
  );
}
