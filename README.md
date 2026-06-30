# Data-Vendor Design System

A reusable **Next.js 16 + Tailwind v4** starter for data-vendor marketing sites.
The base theme is a pixel-faithful reproduction of the design *language* of
[financialdatasets.ai](https://www.financialdatasets.ai) — warm neutral canvas,
Inter + JetBrains Mono, a single teal data accent, and a restrained,
data-forward component set. Each new site overrides a handful of brand tokens
and swaps copy; everything else stays consistent.

> Tokens and component *patterns* were extracted (colors, type scale, spacing,
> layout structure). No proprietary copy, logos, or assets from the source are
> included — all demo content is original placeholder text.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

- `/` — demo homepage (the full system in context)
- `/styleguide` — living token + component reference (toggle light/dark)

## Spin up a new vendor site

1. **Copy the repo** (or this folder) to a new project directory.
2. **Edit `lib/site.config.ts`** — the single source of per-site config:
   - `name`, `tagline`, `domain`
   - `nav` and `footer` link arrays
   - `brand` — token overrides (see below). Leave `{}` for the base look.
3. **Swap the logo** mark in `components/ui/logo.tsx` (SVG + wordmark).
4. **Replace copy** in `app/page.tsx` and the sample data in
   `components/blocks/benchmark.tsx`.
5. Ship.

### Re-skinning: brand overrides

The base look is themeable by overriding a small set of CSS variables, injected
from `lib/site.config.ts` onto `<html>` (see `brandStyle()` in that file):

```ts
// lib/site.config.ts
export const siteConfig: SiteConfig = {
  name: "Acme Signals",
  // ...
  brand: {
    accent: "#2383f4",        // the ONE accent → also drives chart "present"
    chartPresent: "#2383f4",  // optional; defaults to accent
    // background: "#fafafa",  // optional neutral override
    // foreground: "#111111",
    // fontDisplay: "var(--font-your-display)",
  },
};
```

That's the whole differentiation surface: change the accent (and optionally the
neutral or display font) and the site reads as a distinct brand while staying
structurally identical. Everything else inherits from `styles/tokens.css`.

## Structure

```
app/
  layout.tsx            # fonts (Inter, JetBrains Mono) + brand injection
  page.tsx              # demo homepage
  styleguide/page.tsx   # living reference
  globals.css           # Tailwind v4 @theme mapping + base layer
styles/
  tokens.css            # ALL design tokens (light + dark) — the source of truth
lib/
  site.config.ts        # per-vendor config + brand overrides
  utils.ts              # cn()
components/
  ui/                   # Button, Badge, MonoLabel, Logo, Nav, Footer,
                        # Section, StatBand, DemoPanel, Tabs, CodeBlock,
                        # BarChart, ParticleField, ThemeToggle
  blocks/
    benchmark.tsx       # tabbed comparison chart (composed from ui/)
```

## Design language (one-liner)

Warm off-white canvas `#f7f7f4`, warm near-black ink `#26251e`, one teal accent
`#1f8a65`. Inter for display/UI (700, tight tracking), JetBrains Mono for all
data/labels/code. Signature move: small **uppercase tracked mono labels**
(`MonoLabel`) for eyebrows, legends, axes, and status. See `DESIGN.md` for the
full spec.

## Notes

- Dark mode ships out of the box (`.dark` on `<html>`, `ThemeToggle` persists it).
- Motion respects `prefers-reduced-motion` (the hero particle field renders a
  still frame).
- No UI dependencies beyond React/Next/Tailwind + `clsx`/`tailwind-merge`. The
  chart and particle field are dependency-free.
