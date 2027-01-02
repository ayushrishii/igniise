# igniise V1 release record

## Current release

- Release: `v1.0.0`
- Production source: `main`, application merge `52716c2`
- Release PR: https://github.com/ayushrishii/igniise/pull/2
- Public domain: https://www.igniise.com
- Production deployment: `dpl_AKeXMxmvSySwy3JN1k3YUhYcjJjF`
- Deployment URL: https://igniise-p9f3e37nx-ayushrishii.vercel.app
- GitHub CI: passing on `main`
- Verification: 71 unit tests, 48 local production browser tests, 45 public Production browser tests, clean npm installation, and standard/Vercel production builds

`www.igniise.com` is assigned to the Production deployment, and `igniise.com` redirects to it with a `308`. The approved investigation, launch articles, sources, evidence records, and forthcoming placeholders are published in Sanity.

## Infrastructure

- Preview and Production use separate Neon resources.
- Both database schemas migrated successfully with the idempotent `db:migrate` script.
- Preview and Production have independent `TOKEN_SECRET` and `SANITY_PREVIEW_SECRET` values.
- `APP_ORIGIN` is `https://www.igniise.com` in both environments.
- Sanity's native Vercel integration supplies project, dataset, read-token, and write-token aliases.
- Resend's existing verified `igniise.com` resource is connected to Preview and Production.
- Research & Investigations and Sovereign Builder Topics are configured in both environments.

## Content and editorial acceptance

The approved launch publication contains 21 documents: two full articles, five forthcoming placeholders, one investigation, four sources, four claims, and five assumptions. The Mandate and Powering Intelligence remain explicitly hypothetical and revisable. The eStruxture teardown cites four dated public sources, preserves the C$1.50B/C$1.55B discrepancy as an open reconciliation item, and includes its countercase and disclosure checklist. Publication used a dry-run-validated transaction with published-reference remapping and read-back verification; all draft documents remain available for editorial revision. Forthcoming article routes return real `404` responses and do not produce dead links.

Signed Preview URLs rendered draft content with `noindex, nofollow`, preview disable returned `302`, and the temporary secret was removed. Studio receives the correct project configuration, `https://www.igniise.com` is an allowed credentialed CORS origin, and the Sanity login-provider screen is verified. Studio responses retain baseline security headers while replacing `X-Frame-Options` with a scoped `frame-ancestors 'self' https://*.sanity.io` policy; other routes retain `SAMEORIGIN`. Both the direct Studio URL and the Sanity Dashboard iframe load the editor successfully. `research@igniise.com` is the Production participation recipient and public contact address; Preview participation delivery remains on the test address.

## Staging acceptance evidence

The Preview deployment passed these real provider checks using Resend's delivery-test address:

- Confirmation email requested without creating a subscribed contact first.
- Double opt-in confirmation and welcome email delivery.
- Both Topics activated, then preferences changed to Research only.
- Confirmation and preference token replays rejected.
- Global unsubscribe verified in Resend contact state.
- Resubscription verified with global opt-out cleared and Research opted in.
- Test contact removed after acceptance.
- Participation email delivered with HTML input escaped.
- Participation audit contained category, context, delivery ID, and timestamp metadata.
- Vercel Analytics script and automatic page view returned `200`; `Subscription Confirmed` and `Participation Submitted` conversion events returned `200` with no email addresses or event-data payloads.

All 45 non-mutating hosted browser tests passed, covering WCAG AA in both themes, keyboard behavior, editorial journeys, real `404` routes, metadata, feeds, Studio headers, reduced motion, native cursor behavior, WebGL interactions and fallback, and 375/768/1024/1440px layouts.

A real Chrome trace measured LCP at 1.822 seconds, TTFB at 36 ms, and CLS at 0.08. These are lab measurements; no CrUX field data is available yet. A real-input orb interaction measured 136 ms maximum event duration. Forty concurrent reads across the homepage, research index, both articles, and investigation returned zero failures: median 1.705 seconds, p95 1.745 seconds, maximum 1.773 seconds.

The production-content run exposed and fixed Sanity's nullable source-array contract for source-less articles. Regression coverage now includes rendering and publication validation with `null` sources.

## Production acceptance evidence

- All 45 non-mutating public browser tests passed on `https://www.igniise.com`, including canonical/social metadata, WCAG AA, responsive layouts, editorial journeys, motion, WebGL, feeds, and Studio security headers.
- The `www.igniise.com` alias resolves to `dpl_AKeXMxmvSySwy3JN1k3YUhYcjJjF` on `main` commit `52716c2`.
- A Production confirmation email was requested with Resend's delivery-test address; invalid-token handling succeeded and no contact was confirmed by the smoke test.
- A real participation message was delivered to `research@igniise.com`, and its test token, rate-limit, and audit rows were removed afterward.
- Production Vercel Analytics script, automatic page views, and the `Participation Submitted` conversion event returned `200`. Aggregate custom-event API access requires a Pro or Enterprise plan; no plan change was made.
- The runtime-error report contains only historical Preview errors. None of its error groups reference the current Production deployment.
- GitHub CI passed on the merged `main` commit.

## Dependency audit disposition

The current npm audit reports 15 findings: 12 moderate and 3 high. They are in Vercel/Sanity build and CLI dependency chains (`ajv`, `js-yaml`, and `minimatch`). No `ajv` fix is currently available. npm's suggested forced remediation for the other findings downgrades Sanity to `5.14.1`, which is breaking and is not an acceptable release fix.

Track these upstream and reassess when compatible updates are available. Do not use `npm audit fix --force` to suppress the report. This disposition does not assert that the findings are unreachable; it records their location and the reason forced remediation is rejected.

## Rollback

- The current known-good Production deployment is `dpl_AKeXMxmvSySwy3JN1k3YUhYcjJjF` on application merge `52716c2`.
- The accepted Preview fallback is https://igniise-7zj4d9yd5-ayushrishii.vercel.app on commit `b567ef8`.
- If rollback is required, revert the application merge and redeploy the previous known-good deployment. Reassign the custom domain through Vercel while investigating.
- The local pre-launch Production workflow export is `.vercel/backups/workflow-pre-v1-2027-01-02T13-19-01.549Z.json`; it contains zero token, rate-limit, or audit rows and is excluded from Git.
- Database creation and migrations are additive and idempotent; no destructive migration is part of this release.
- Roll content back through Sanity history where needed; publication retained all draft documents.
- Keep Preview and Production credentials separate during rollback; do not rotate or copy secrets through chat, tickets, or documentation.

## Content-first operation

For routine editorial updates, open `/studio`, edit a draft, preview it, complete the source/countercase/confidentiality/disclosure checks, and publish or revise it. Articles, investigations, sources, claims, assumptions, verdicts, and real PDF assets do not require a code deployment. The public profile links to https://ayushrishi.substack.com. Build full-length research and Sovereign Builder pieces through this workflow, keeping unpublished routes and forthcoming labels accurate. Monitor Vercel errors, provider delivery, Core Web Vitals, Postgres health, and content freshness before prioritizing additional product features.
