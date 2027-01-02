# igniise Operations Guide

## Architecture

The application uses React Router 8 framework mode with server-side rendering, React 19, TypeScript, Vite, and Tailwind CSS. Public article metadata and forms execute on the server; Motion and Lenis enhance navigation on the client.

### Providers

- **Sanity:** editorial documents, relationships, assets, drafts, and Presentation previews.
- **Resend:** global contacts, editorial Topics, confirmation/welcome messages, and participation delivery.
- **Postgres + Drizzle:** single-use workflow tokens, fixed-window rate limits, and metadata-only participation audit records, using Neon HTTP in deployed environments and PGlite for local tests.
- **Vercel Analytics:** automatic page views and named conversion events through `@vercel/analytics/react`.
- **Local editorial data:** clearly labelled handover working copy used when Sanity is not configured.

Server-only secrets stay in `.env`. Vite exposes only the Sanity project ID, dataset, app origin, and public profile settings to browser bundles.

## Local commands

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5050`.

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
npm run test:e2e
npm start
```

`npm start` serves the production build on `127.0.0.1:5050` by default. Set `HOST` and `PORT` to override.

## Environment setup

| Variable group | Required values                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------------- |
| Application    | `APP_ORIGIN`, `DATABASE_URL`, `TOKEN_SECRET`                                                                |
| Sanity         | `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_API_VERSION`, `SANITY_VIEWER_TOKEN`, `SANITY_PREVIEW_SECRET` |
| Draft seed     | `SANITY_EDITOR_TOKEN`                                                                                       |
| Email          | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_RESEARCH_TOPIC_ID`, `RESEND_SOVEREIGN_TOPIC_ID`              |
| Participation  | `PARTICIPATION_RECIPIENT_EMAIL`, `PUBLIC_CONTACT_EMAIL`                                                     |
| Analytics      | Enabled in the Vercel project; no environment variables required                                            |
| Public profile | `PUBLIC_LINKEDIN_URL`                                                                                       |

Use a random `TOKEN_SECRET` of at least 32 characters. Never commit `.env` or paste tokens into documentation, issues, or chat. Run `npm run db:migrate` after configuring each deployed Postgres database. Local development and Playwright use embedded PGlite when no hosted database is configured; production requires `DATABASE_URL`.

Vercel's native Sanity integration is supported directly. Project and dataset settings accept the `SANITY_API_*`, `SANITY_STUDIO_*`, and `NEXT_PUBLIC_SANITY_*` aliases; `SANITY_API_READ_TOKEN` supplies preview reads and `SANITY_API_WRITE_TOKEN` supplies draft seeding. Explicit application variables take precedence. Keep Preview and Production on separate Neon resources and scope each environment's origin and secrets independently.

## Editorial workflow

1. Configure Sanity and open `/studio`.
2. Run `npm run setup:resend` and place the returned Topic IDs in `.env`.
3. Optionally run `npm run seed:sanity` to import handover working copy as **drafts only**. Run `npm run publish:launch` for a no-change validation of the approved V1 launch set, then `npm run publish:launch -- --publish` to publish it with remapped references and read-back verification.
4. Draft or edit articles, investigations, sources, claims, assumptions, verdict versions, and downloadable PDFs.
5. Complete the source, countercase, confidentiality, and disclosure checks.
6. Preview drafts through Sanity Presentation, then publish.
7. Replace every illustrative launch item with approved content before public launch.

Public queries expose only `published` and `revised` articles. `forthcoming` items do not create article links or empty routes. Preview cookies are HTTP-only, signed, same-site, and short-lived. Preview metadata includes `noindex`. Visual-editing stega uses `SANITY_STUDIO_URL`, defaulting to `/studio` on `APP_ORIGIN`.

### Content relationships

- Articles can reference a parent investigation and dated sources.
- Investigations reference claims, assumptions, and related articles.
- Assumptions retain previous value, revised value, reason, evidence, impact, and date.
- Verdicts retain decision history, conditions, unknowns, reopening evidence, and date.
- Executive brief links render only when a real PDF asset exists.

## Subscription operations

Resend uses Global Contacts + Topics, not deprecated Audiences.

1. A reader selects Research & Investigations, Sovereign Builder, or Everything.
2. The application stores an HMAC-protected, expiring, single-use confirmation token and sends a confirmation email. No contact is subscribed yet.
3. A POST confirmation action upserts the contact and opts it into selected Topics.
4. The welcome email contains preference and global-unsubscribe links.
5. Preference updates read current Topic state and require a new single-use token. Global unsubscribe sets the contact’s global opt-out.
6. Opening a link never changes state; every mutation requires a same-origin POST.

`Everything` maps to both Topics without creating duplicate contacts. Contacts remain exportable in Resend. Delivery analytics remain in the Resend dashboard.

## Participation operations

Readers can challenge an assumption, add a missing variable, compare notes, discuss the work, request a correction, or contact about privacy.

Submissions use native constraints plus server-side Zod validation, same-origin checks, honeypot and timing checks, rate limits, bounded fields, and idempotency keys. Fixed-window counters use a single atomic Postgres upsert compatible with Neon HTTP and PGlite. Email markup escapes user content. Audit records contain only submission ID, category, context, delivery ID, and timestamp—not email addresses or message bodies.

The email fallback renders only when `PUBLIC_CONTACT_EMAIL` is configured. Unconfigured providers produce observable error states rather than simulated success.

## Motion and accessibility

Lenis supplies inertial wheel scrolling for fine pointers. Native touch scrolling and the native cursor remain unchanged. Reduced-motion users receive immediate navigation and static compositions.

Major sections use native CSS `view()` timelines when supported and an IntersectionObserver fallback. Hero lines have finite entrances. Button, navigation, and form responses use transform/opacity transitions. Investigation module navigation marks the current section and completes anchor navigation with focus on the destination heading.

The hero orb uses a single WebGL1 point canvas with 17,800 static vertices: 12,000 Fibonacci-sphere points and 5,800 deterministic samples from `assets/brand/logo-icon.svg`. `app/lib/logo-orb/` separates rasterization/geometry, shaders, WebGL resources, palette conversion, and Motion physics. `frame.update()` drives rendering while `inertia()` and `spring()` handle release and click responses. Geometry never reallocates per frame, debris is capped at 12 bursts, DPR is capped at 2, and IntersectionObserver/document visibility stop the loop offscreen. Resize, theme, motion-preference, observer, and WebGL resources are disposed on unmount.

The component preserves gold/white default palettes; the homepage maps its CSS custom properties to the current paper/ink/cobalt theme. Reduced motion renders one static completed orb and blocks interaction-driven movement. A missing WebGL context renders the static monogram instead. Production Chromium on the current desktop measured 59.88 fps at a 16.7 ms median frame time across idle, hover, and drag, with zero frames above 25 ms and zero console warnings. Headless software WebGL is slower and is not the hardware performance benchmark.

The installed animation libraries are `motion`, `lenis`, `animejs`, and `@react-spring/web`. Use them only when a new interaction calls for their model; do not introduce another motion system for an existing pattern.

## Startup, ambient effects, and theme

The anime.js preloader plays once per session and is bypassed for reduced motion. The hero fluid layer, dynamic grid, and WebGL orb use the current palette and share one ambient pause/resume control owned by the homepage. The site supports system light/dark preferences and an explicit override reflected through `data-theme`, `localStorage`, and `color-scheme` metadata. A final fixed banner reveals the igniise monogram with a back-to-top action. The main footer inverts the banner surface and casts a soft shadow across their shared crease. Pointer behavior uses the native cursor without decorative followers.

## Security and privacy

- Same-origin POST mutations and safe redirect validation.
- HMAC-protected single-purpose workflow tokens with expiration and replay prevention.
- HTTP-only signed preview cookies and `noindex` preview pages.
- Ten-second Resend request timeouts and idempotent delivery.
- No sensitive values in analytics events or application logs.
- Response headers restrict framing, MIME sniffing, referrer leakage, and powerful browser features.
- Expired tokens older than 30 days and rate-limit windows older than 24 hours are removed during store initialization.

## Verification

The release gate is:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Browser coverage includes editorial journeys, forms, invalid links, RSS/sitemap/robots, metadata, sharing, security headers, Studio configuration, orb rendering/interactions, static reduced-motion pixels, WebGL fallback, offscreen draw-call suspension, motion, anchor focus, footer/banner contrast, and native cursor behavior. Axe audits run on every route in both themes, and responsive tests check 375, 768, 1024, and 1440px.

Real provider delivery, Sanity visual editing, and analytics require live credentials for final acceptance. Dependency audit findings are tracked separately from application behavior; do not force major dependency downgrades merely to silence them.

## Key directories

- `app/routes/`: public pages, forms, feeds, preview, and Studio route.
- `app/components/`: brand, editorial, form, sharing, and motion components.
- `app/services/`: content, subscription, participation, token, rate-limit, and provider services.
- `app/lib/`: content types, local working data, validation, metadata, and utilities.
- `sanity/schemaTypes/`: editorial document schemas.
- `assets/brand/`: source brand assets.
- `public/assets/`: browser-served assets.
- `e2e/`: production browser acceptance tests.
- `scripts/`: Sanity seed and Resend Topic setup.
