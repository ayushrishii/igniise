import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import "@fontsource-variable/instrument-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import type { Route } from "./+types/root";
import "./app.css";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { PlausibleAnalytics } from "./components/analytics";
import { MotionProvider } from "./components/motion-provider";
import { Preloader } from "./components/preloader";
import { FooterReveal } from "./components/footer-reveal";
import { getPreviewState } from "./sanity/session.server";

export async function loader({ request }: Route.LoaderArgs) {
  return getPreviewState(request);
}

export function meta({ loaderData }: Route.MetaArgs) {
  return loaderData?.preview
    ? [{ name: "robots", content: "noindex, nofollow" }]
    : [];
}

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
];

export function headers() {
  return {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy":
      "geolocation=(), camera=(), microphone=(), accelerometer=()",
    "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
    "Cache-Control": "public, max-age=0, must-revalidate",
    Vary: "Cookie",
  };
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <script src="/theme-init.js" />
        <Meta />
        <Links />
      </head>
      <body>
        <Preloader />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="site-content">
        <SiteHeader />
        <MotionProvider>
          <Outlet />
        </MotionProvider>
        <SiteFooter />
      </div>
      <FooterReveal />
      <div className="footer-reveal-spacer" aria-hidden="true" />
      <PlausibleAnalytics />
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Something went wrong";
  let details = "The page could not be loaded. Return home or try again.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message =
      error.status === 404 ? "404 · Page not found" : `${error.status} · Error`;
    details =
      error.status === 404
        ? "This destination does not exist or has not been published."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main id="main-content" className="site-container min-h-dvh py-24">
      <p className="eyebrow">igniise.</p>
      <h1 className="mt-6 text-5xl tracking-[-0.05em]">{message}</h1>
      <p className="mt-6 max-w-prose text-lg text-muted">{details}</p>
      <a href="/" className="text-link mt-8">
        Return home
      </a>
      {stack && (
        <pre className="mt-8 overflow-x-auto border border-line p-4 text-xs">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
