# igniise V1 release record

## Current candidate

- Branch: `release/v1`
- Candidate: `b567ef8`
- Review PR: https://github.com/ayushrishii/igniise/pull/2
- Preview domain: https://www.igniise.com
- Accepted Preview deployment: https://igniise-7zj4d9yd5-ayushrishii.vercel.app
- Vercel and GitHub CI checks: passing for the candidate commit
- Verification: 70 unit tests, 48 local production browser tests, 45 hosted browser tests, clean npm installation, and standard/Vercel production builds

The `www.igniise.com` domain is currently scoped to `release/v1`. Production remains pending final cutover. The approved investigation, launch articles, sources, evidence records, and forthcoming placeholders are published in Sanity.

## Infrastructure

- Preview and Production use separate Neon resources.
- Both database schemas migrated successfully with the idempotent `db:migrate` script.
- Preview and Production have independent `TOKEN_SECRET` and `SANITY_PREVIEW_SECRET` values.
- `APP_ORIGIN` is `https://www.igniise.com` in both environments.
- Sanity's native Vercel integration supplies project, dataset, read-token, and write-token aliases.
- Resend's existing verified `igniise.com` resource is connected to Preview and Production.
- Research & Investigations and Sovereign Builder Topics are configured in both environments.

## Live acceptance evidence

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

The approved launch publication contains 21 documents: two full articles, five forthcoming placeholders, one investigation, four sources, four claims, and five assumptions. The Mandate and Powering Intelligence remain explicitly hypothetical and revisable. The eStruxture teardown cites four dated public sources, preserves the C$1.50B/C$1.55B discrepancy as an open reconciliation item, and includes its countercase and disclosure checklist. Publication used a dry-run-validated transaction with published-reference remapping and read-back verification; all draft documents remain available for editorial revision. Forthcoming article routes return real `404` responses and do not produce dead links.

Signed Preview URLs rendered draft content with `noindex, nofollow`, preview disable returned `302`, and the temporary secret was removed. Studio receives the correct project configuration, `https://www.igniise.com` is an allowed credentialed CORS origin, and the Sanity login-provider screen is verified. Studio responses retain baseline security headers while replacing `X-Frame-Options` with a scoped `frame-ancestors 'self' https://*.sanity.io` policy; other routes retain `SAMEORIGIN`. Both the direct Studio URL and the Sanity Dashboard iframe load the editor successfully. `research@igniise.com` is configured as the Production participation recipient and public contact address in both environments; Preview participation delivery remains on the test address.

## Staging acceptance results

- All 45 non-mutating hosted browser tests passed, covering WCAG AA in both themes, keyboard behavior, editorial journeys, real `404` routes, metadata, feeds, Studio headers, reduced motion, native cursor behavior, WebGL interactions and fallback, and 375/768/1024/1440px layouts.
- A real Chrome trace measured LCP at 1.822 seconds, TTFB at 36 ms, and CLS at 0.08. These are lab measurements; no CrUX field data is available yet.
- A real-input orb interaction measured 136 ms maximum event duration.
- Forty concurrent reads across the homepage, research index, both articles, and investigation returned zero failures. Median completion was 1.705 seconds, p95 was 1.745 seconds, and maximum was 1.773 seconds.
- The production-content run exposed and fixed Sanity's nullable source-array contract for source-less articles. Regression coverage now includes rendering and publication validation with `null` sources.

## Remaining launch checks

1. Merge the reviewed release PR, deploy Production, rerun provider smoke tests, send one real-inbox participation check, and verify the final domain.
2. Tag `v1.0.0` and publish the GitHub release after Production acceptance.

## Dependency audit disposition

The current npm audit reports 15 findings: 12 moderate and 3 high. They are in Vercel/Sanity build and CLI dependency chains (`ajv`, `js-yaml`, and `minimatch`). No `ajv` fix is currently available. npm's suggested forced remediation for the other findings downgrades Sanity to `5.14.1`, which is breaking and is not an acceptable release fix.

Track these upstream and reassess when compatible updates are available. Do not use `npm audit fix --force` to suppress the report. This disposition does not assert that the findings are unreachable; it records their location and the reason forced remediation is rejected.

## Rollback

- The accepted known-good deployment before initial Production cutover is https://igniise-7zj4d9yd5-ayushrishii.vercel.app on commit `b567ef8`.
- No accepted Production deployment exists before this cutover. If initial cutover fails, reassign `www.igniise.com` to the accepted Preview deployment while investigating.
- The local Production workflow export is `.vercel/backups/workflow-pre-v1-2027-01-02T13-19-01.549Z.json`; it contains zero token, rate-limit, or audit rows and is excluded from Git.
- Database creation and migrations are additive and idempotent; no destructive migration is part of this release.
- Revert the release merge commit and redeploy the previous known-good Vercel deployment for application rollback. Roll content back through Sanity history where needed; publication retained all draft documents.
- Keep Preview and Production credentials separate during rollback; do not rotate or copy secrets through chat, tickets, or documentation.
