# igniise

A public investment-research platform for inspectable analysis, living investigations, and professional participation.

## Local development

Requires Node.js 22 or newer.

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5050`.

## Verification

```bash
npm run typecheck
npm run lint
npm test
npx playwright install chromium
npm run test:e2e
npm run build
```

## Content and service setup

The editorial model is designed for Sanity, with embedded Studio and authenticated draft previews. Resend provides confirmation, welcome, participation, and preference/unsubscribe email flows through Topics. Vercel Analytics provides privacy-conscious page views and named conversion events.

Copy `.env.example` to `.env` and supply the provider values locally. Never commit `.env`. Without provider credentials, the public reading experience uses the explicitly labelled local editorial dataset and subscription/delivery actions report their configuration state rather than simulating success.

The embedded Studio is available at `/studio` after configuration. To import the handover working copy as unpublished drafts, add a temporary editor token and run `npm run seed:sanity`. Review every item before publishing; the seed command does not publish research.

For Resend, verify a sending domain, configure the from/recipient addresses and a random `TOKEN_SECRET`, then run `npm run setup:resend`. The script prints the two Topic IDs to place in `.env`. Resend provides exportable global contacts, delivery analytics, and topic-level subscription state. Real email acceptance requires provider credentials; the unconfigured local site deliberately reports unavailable delivery.

## Editorial rules

Material claims require dated sources or an explicit assumption label. Substantial research includes a countercase. Corrections and material revisions remain visible. Hypothetical exhibits are identified as hypothetical and do not represent a live project or personalized investment advice.

See `DESIGN.md` for the visual system, `docs/OPERATIONS.md` for architecture, provider setup, editorial workflows, security, and verification, and `igniise_MVP_Product_Handover.md` for the product definition.
