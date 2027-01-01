# igniise V1 release record

## Current candidate

- Branch: `release/v1`
- Candidate: current PR head; last application change: `77efdc0`
- Review PR: https://github.com/ayushrishii/igniise/pull/2
- Preview domain: https://www.igniise.com
- Vercel and GitHub CI checks: passing for the candidate commit
- Verification: 56 unit tests, 48 production browser tests, clean npm installation, and standard/Vercel production builds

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

The handover seed completed with 6 articles and 1 investigation as drafts. Publishing has not been performed.

## Remaining launch checks

1. Verify draft read-back with the Sanity viewer token and complete Studio draft/preview/revision review.
2. Replace the Preview-only participation test recipient with the approved Production recipient and configure the public contact email.
3. Configure and verify Plausible if launch analytics are enabled.
4. Approve final public copy, sources, disclosures, downloadable files, and launch essays.
5. Publish approved Sanity content and verify the complete public site on the candidate.
6. Merge the reviewed release PR, deploy Production, rerun provider smoke tests, and verify the final domain.
7. Tag `v1.0.0` and publish the GitHub release after Production acceptance.

## Dependency audit disposition

The current npm audit reports 15 findings: 12 moderate and 3 high. They are in Vercel/Sanity build and CLI dependency chains (`ajv`, `js-yaml`, and `minimatch`). No `ajv` fix is currently available. npm's suggested forced remediation for the other findings downgrades Sanity to `5.14.1`, which is breaking and is not an acceptable release fix.

Track these upstream and reassess when compatible updates are available. Do not use `npm audit fix --force` to suppress the report. This disposition does not assert that the findings are unreachable; it records their location and the reason forced remediation is rejected.

## Rollback

- Revert the release merge commit and redeploy the previous known-good Vercel deployment.
- Reassign the custom domain to the previous deployment if cutover needs to be reversed.
- Database creation and migrations are additive and idempotent; no destructive migration is part of this release.
- Seeded Sanity documents are drafts with `seed-` IDs and can be replaced or removed without affecting unapproved public content.
- Keep Preview and Production credentials separate during rollback; do not rotate or copy secrets through chat, tickets, or documentation.
