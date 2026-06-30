# DESIGN.md — Data-Vendor Design System

The committed visual spec. Tokens live in `styles/tokens.css` (the source of
truth); this document explains intent and usage. Derived by extracting the
design language of financialdatasets.ai (computed styles + compiled CSS).

---

## 1. Voice

Quiet, precise, data-forward. The interface gets out of the way of the numbers.
Monochrome warm-neutral base with **one** accent (teal) reserved for
positive/current data and rare emphasis. Nothing shouts; hierarchy comes from
weight, size, and space — not color or decoration.

**Register:** brand/marketing (design *is* the product surface).

---

## 2. Color

Warm neutral system. The neutral is genuinely warm (a trace of olive in the
ink), not a cool gray. This is identity-preserving — these are the source's
committed brand colors, not a default.

| Role | Light | Dark | Use |
|---|---|---|---|
| `--background` | `#f7f7f4` | `#14120b` | Page canvas |
| `--surface` | `#f2f1ed` | `#1b1913` | Cards, demo panels, code blocks |
| `--foreground` | `#26251e` | `#edecec` | Primary text, ink |
| `--muted-foreground` | `#26251e99` | `#edecec99` | Secondary text (60% ink) |
| `--primary` | `#26251e` | `#edecec` | Solid ink fills |
| `--accent` | `#1f8a65` | `#1f8a65` | THE accent (teal) — current/positive |
| `--border` | `#d4d4d4` | `#33333380` | Hairlines, field borders |
| `--border-strong` | `#26251e` | `#edecec` | Outline-button borders |
| `--negative` | `#dc2626` | `#f87171` | Errors, declines |
| `--info` | `#2383f4` | `#2383f4` | Links/info (rare) |

**Buttons** carry their own semantic tokens (`--btn-primary-*`,
`--btn-secondary-*`) because the solid CTA uses a slightly deeper near-black
(`#14120b`) than body ink.

**Rules**
- Body text is full-strength `--foreground` (≥ 4.5:1 on canvas). `muted-foreground`
  is for genuinely secondary copy only — never long-form body.
- Accent is a budget, not a default. If two things are teal, one is wrong.
- Charts are monochrome + accent: `--chart-past` (ink) vs `--chart-present` (teal).

---

## 3. Typography

- **Display / UI:** Inter (variable). Headlines at **700**, tight tracking
  `-0.025em`. Section headings **600**.
- **Mono:** JetBrains Mono — all data, code, axis/legend/status labels, and the
  signature uppercase tracked labels.

| Style | Size | Weight | Tracking | Line height |
|---|---|---|---|---|
| Display (`.text-display`) | clamp 40→60px | 700 | -0.025em | 1.25 |
| Heading (`.heading`, h2/h3) | 24px | 600 | -0.025em | 1.33 |
| Body | 16px | 400 | — | 1.5 |
| Small | 14px | 400/500 | — | 1.5 |
| Mono label (`.mono-label`) | 12px | 500 | 0.08em, UPPERCASE | 1 |

- Display ceiling is 60px; never larger. `text-wrap: balance` on headings,
  `pretty` on prose. Body measure capped ~65–75ch.
- **The signature element** is `MonoLabel`: small uppercase tracked mono used for
  eyebrows, legends, axis labels, and status (`RESPONSE 200 OK`). This is the
  deliberate, branded alternative to the generic uppercase eyebrow — use it as
  the brand's cadence, not on literally every section.

---

## 4. Space, radius, elevation

- **Section rhythm:** 64px block padding (80px ≥ md) via `.section`.
- **Containers:** `--container` 72rem (content), `--container-wide` 80rem (nav).
- **Radius:** buttons/inputs `8px` (`--radius-md`); demo panels & code blocks
  `16px` (`--radius-2xl`); pills `9999px`.
- **Elevation:** barely-there. Buttons get `--shadow-xs`; large surfaces rely on
  a 1px border, not shadow. No glow, no glass.

---

## 5. Components (`components/ui`)

| Component | Notes |
|---|---|
| `Button` / `ButtonLink` | `primary` (solid dark), `secondary` (outline), `accent` (teal), `ghost`. Sizes sm/md/lg. |
| `Badge` | `mono` variant = the tracked-uppercase pill (e.g. status / "now in GA"). |
| `MonoLabel` | Signature label primitive. |
| `Logo` | Cube mark + semibold wordmark; swap per vendor. |
| `Nav` | Sticky; transparent at top, hairline + blur once scrolled; mobile disclosure. |
| `Footer` | Centered, pipe-separated, quiet. |
| `Section` / `SectionHeading` | Rhythm wrapper + heading with optional eyebrow. |
| `StatBand` | Metrics with 1px leading rules (deliberate divider, exactly 1px). |
| `DemoPanel` / `SearchField` | The large rounded showcase container + search input. |
| `Tabs` | Underline indicator; `mono` variant for code-language tabs. Keyboard-navigable. |
| `CodeBlock` | API request (editor chrome + language tabs + Run) ╱ response (status + copy). |
| `BarChart` | Two-series comparison, mono labels, dotted gridlines, framed Y axis. Pure SVG. |
| `ParticleField` | Hero generative point-sphere on canvas; reduced-motion + visibility aware. |
| `ThemeToggle` | Flips `.dark`, persists to localStorage. |

---

## 6. Motion

- Easing: `--ease-out-quart` / `--ease-out-expo`. No bounce/elastic.
- Durations: 0.15s (fast), 0.25s (base), 0.5s (slow).
- `prefers-reduced-motion`: all transitions collapse; particle field shows a
  still frame.

---

## 7. Anti-patterns (do not ship)

- Gradient text, glassmorphism-by-default, colored side-stripe borders (>1px).
- Accent used as decoration. Teal earns its place on data and one CTA accent.
- Eyebrow on every section. `MonoLabel` is a cadence, used where it carries meaning.
- Light-gray body text. Body is full-strength ink.

---

## 8. Per-vendor theming

Override only `--accent` (+ `--chart-present`), and optionally the neutral or
display font, via `siteConfig.brand`. One system, many skins. See README.
