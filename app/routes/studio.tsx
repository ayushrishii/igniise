import { useEffect, useState, type ComponentType } from "react";
import type { Config } from "sanity";
import { useLoaderData } from "react-router";
import { contentStoreFromEnvironment } from "~/sanity/config";
import { securityHeaders } from "~/lib/security-headers";

export function headers() {
  return {
    ...securityHeaders,
    "X-Frame-Options": "",
    "Content-Security-Policy": "frame-ancestors 'self' https://*.sanity.io",
  };
}

export function loader() {
  return {
    configured: contentStoreFromEnvironment(process.env) === "sanity",
  };
}

export function meta() {
  return [
    { title: "Editorial office — igniise" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function StudioRoute() {
  const { configured } = useLoaderData<typeof loader>();
  const [implementation, setImplementation] = useState<{
    Studio: ComponentType<{ config: Config }>;
    config: Config;
  } | null>(null);

  useEffect(() => {
    let active = true;
    void Promise.all([import("sanity"), import("../../sanity.config")]).then(
      ([sanity, config]) => {
        if (active)
          setImplementation({ Studio: sanity.Studio, config: config.default });
      },
    );
    return () => {
      active = false;
    };
  }, []);

  if (!configured) {
    return (
      <main id="main-content" className="site-container min-h-dvh py-24">
        <p className="eyebrow">Editorial office</p>
        <h1 className="mt-4 text-4xl">Editorial office not configured</h1>
        <p className="mt-4 max-w-prose text-muted">
          Add <code>SANITY_PROJECT_ID</code> and <code>SANITY_DATASET</code> to
          the local environment, then restart the server.
        </p>
      </main>
    );
  }

  if (!implementation) {
    return (
      <main id="main-content" className="site-container min-h-dvh py-24">
        <p className="eyebrow">Editorial office</p>
        <h1 className="mt-4 text-4xl">Loading Sanity Studio…</h1>
        <p className="mt-4 text-muted">
          Local configuration is required before editorial sign-in.
        </p>
      </main>
    );
  }

  const { Studio, config } = implementation;
  return <Studio config={config} />;
}
