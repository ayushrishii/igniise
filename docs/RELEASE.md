# igniise V1 release record

## Current candidate

- Branch: `release/v1`
- Candidate: current PR head; last application change: `1799872`
- Review PR: https://github.com/ayushrishii/igniise/pull/2
- Preview domain: https://www.igniise.com
- Vercel and GitHub CI checks: passing for the candidate commit
- Verification: 63 unit tests, 49 production browser tests, clean npm installation, and standard/Vercel production builds

The `www.igniise.com` domain is currently scoped to `release/v1`. Production remains pending final content approval and cutover. The public homepage reports `Active investigation unavailable` until an investigation is published in Sanity.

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

The handover seed completed with 6 articles and 1 investigation as drafts. Viewer-token read-back verified all 16 seed documents and confirmed that none are published. The eStruxture financing teardown and four dated source documents are also drafts; its signed article preview, resolved sources, and `noindex` metadata are verified. Signed Preview URLs rendered the draft homepage with `noindex, nofollow`, preview disable returned `302`, and the temporary secret was removed. Studio receives the correct project configuration, `https://www.igniise.com` is an allowed credentialed CORS origin, and the Sanity login-provider screen is verified. Studio responses retain the baseline security headers while replacing `X-Frame-Options` with a scoped `frame-ancestors 'self' https://*.sanity.io` policy; other routes retain `SAMEORIGIN`. Both the direct Studio URL and the Sanity Dashboard iframe load the editor successfully. `research@igniise.com` is configured as the Production participation recipient and the public contact address in both environments; Preview participation delivery remains on the test address.

## Remaining launch checks

1. Review and approve Studio drafts and revisions, then send one real-inbox participation check after Production deployment.
2. Approve final public copy, sources, disclosures, downloadable files, and launch essays.
3. Publish approved Sanity content and verify the complete public site on the candidate.
4. Merge the reviewed release PR, deploy Production, rerun provider smoke tests, and verify the final domain.
5. Tag `v1.0.0` and publish the GitHub release after Production acceptance.

## Dependency audit disposition

The current npm audit reports 15 findings: 12 moderate and 3 high. They are in Vercel/Sanity build and CLI dependency chains (`ajv`, `js-yaml`, and `minimatch`). No `ajv` fix is currently available. npm's suggested forced remediation for the other findings downgrades Sanity to `5.14.1`, which is breaking and is not an acceptable release fix.

Track these upstream and reassess when compatible updates are available. Do not use `npm audit fix --force` to suppress the report. This disposition does not assert that the findings are unreachable; it records their location and the reason forced remediation is rejected.

## Rollback

- Revert the release merge commit and redeploy the previous known-good Vercel deployment.
- Reassign the custom domain to the previous deployment if cutover needs to be reversed.
- Database creation and migrations are additive and idempotent; no destructive migration is part of this release.
- Seeded Sanity documents are drafts with `seed-` IDs and can be replaced or removed without affecting unapproved public content.
- Keep Preview and Production credentials separate during rollback; do not rotate or copy secrets through chat, tickets, or documentation.
