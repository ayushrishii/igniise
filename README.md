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

The editorial model is designed for Sanity, with embedded Studio and authenticated draft previews. Resend provides confirmation, welcome, participation, and preference/unsubscribe email flows through Topics. Plausible provides optional privacy-conscious analytics.

Copy `.env.example` to `.env` and supply the provider values locally. Never commit `.env`. Without provider credentials, the public reading experience uses the explicitly labelled local editorial dataset and subscription/delivery actions report their configuration state rather than simulating success.

## Editorial rules

Material claims require dated sources or an explicit assumption label. Substantial research includes a countercase. Corrections and material revisions remain visible. Hypothetical exhibits are identified as hypothetical and do not represent a live project or personalized investment advice.

See `DESIGN.md` for the visual system and `igniise_MVP_Product_Handover.md` for the product definition.
