# igniise Design System

## Direction

**Technical editorialism with visible thinking.** The interface combines tile.pt's exposed modular grid, electric cobalt, off-white/near-black polarity, oversized lowercase grotesk type, split rectangular controls, and masked scroll choreography with the indexed information rows and evidence discipline documented in VoltAgent's Palantir design analysis. The supplied monogram and ASCII research schematic are original to igniise.

The homepage leads with the active question. Motion explains relationships among power, capital, evidence, and judgment; it never substitutes for research activity.

## Tokens

### Color

- `paper`: warm-neutral off-white, primary reading canvas.
- `ink`: cool near-black, primary type and dark canvas.
- `cobalt`: vivid electric blue, primary action, monogram field, and schematic ink; keep below roughly 10% of most reading views.
- `line`: low-contrast structural rules; interactive boundaries use a darker token.
- `muted`: secondary text with at least 4.5:1 body contrast.
- Evidence states pair text/icons with color: observed, reported, estimated, assumed, disputed.

Colors are implemented as OKLCH primitives, then semantic and component tokens. Pure black and pure white are not used.

### Typography

- Display/body: Instrument Sans Variable, locally bundled under its SIL Open Font License.
- Metadata/evidence IDs: IBM Plex Mono, locally bundled under its SIL Open Font License.
- Hero: fluid 3.4–7.5rem, weight 450, line-height 0.95, negative tracking.
- Section display: fluid 2.5–5rem, line-height 1.
- Body: 16–20px, line-height 1.55–1.7, reading measure 65–72ch.
- Metadata: 12–14px; never rely on uppercase alone to convey meaning.

### Geometry and depth

- Mobile-first twelve-column conceptual grid; visible hairlines on expressive surfaces, quiet reading surfaces for articles.
- Square to 4px corners. Split buttons share a boundary and invert on hover/focus.
- Depth comes from surface polarity and aligned ASCII line work, not card shadows, glassmorphism, or arbitrary floating geometry.
- Spacing follows 4/8px increments. Reading content remains visually quieter than the homepage.

## Components

- Header: one semantic navigation tree, native popover on narrow screens, inline when the row fits, `aria-current` on the active route.
- Indexed rows: decision-led title, category, date/status, and a directional action; full-row keyboard destination.
- Evidence badges: persistent text labels with accessible contrast.
- Forms: persistent labels, native constraints plus server validation, error summary/focus management, and live submission feedback.
- Investigation modules: mandate, ledger, assumptions, capital stack, breakpoint, and verdict use distinct document sections rather than nested cards.
- Downloads: real file destinations only, with file type and size when known.

## Motion

- Interactive responses use 160–240ms ease-out transforms/opacity.
- The supplied white monogram sits on a cobalt field in the header and favicon; do not recolor it for light backgrounds.
- The hero orb renders 12,000 Fibonacci-sphere points and 5,800 deterministic monogram points through one WebGL1 canvas. Semantic content and controls stay in the DOM; no particle nodes or SVG particle instances are created.
- Orb entrance, breathing, hover dimples, shockwaves, drag inertia, and debris use Motion generators and a bounded frame loop. The full-bleed canvas follows the current paper/ink/cobalt theme, with readable copy above it and a shared ambient pause control.
- Reduced-motion users receive a static orb without idle movement, ripples, inertia, or debris. WebGL-unavailable browsers receive the static monogram.
- Focus outlines remain unclipped and visible. Menus use native light dismiss/Escape behavior.

## Startup, ambient effects, and theme

- Startup uses the supplied monogram with an anime.js stroke draw, bottom-up fill, hold, and curtain lift. It runs once per session and is skipped for reduced motion.
- The hero fluid layer uses only the cobalt/blue-soft/paper palette beneath the dynamic grid. Ambient motion has a visible pause/resume control.
- Light and dark schemes use the same primitive roles and support system preference, an explicit override, and `color-scheme` metadata. Contrast is verified separately in both schemes.
- The final scroll space reveals a fixed igniise banner with a back-to-top action. The main footer uses the inverse surface color and casts a soft shadow across the shared crease. On smaller screens the banner remains in normal document flow.
- Pointer behavior uses the native cursor without decorative followers.

## Responsive behavior

- 375px: single column, full-width split actions, compact popover navigation, 48px minimum form/action targets, no horizontal page scroll.
- 768px: two-column editorial rows where readable.
- 1024px: split hero and investigation dashboard.
- 1440px: twelve-column grid and large display type; content container caps at 1600px.

## Guardrails

Do not invent reader metrics, testimonials, live-project status, or research conclusions. Do not use decorative motion to imply activity. Do not ship empty links, fake downloads, generic gradient hero treatments, emoji icons, or unreviewed interactive financial models.
