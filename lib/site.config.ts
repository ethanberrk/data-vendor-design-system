/* =============================================================================
   PER-VENDOR SITE CONFIG
   -----------------------------------------------------------------------------
   This is the ONE file you edit to spin up a new data-vendor site.
   - `brand`  → token overrides injected as inline CSS vars (see app/layout.tsx)
   - `site`   → name, nav, footer, copy
   Leave `brand` empty to ship the pixel-faithful base (financialdatasets.ai look).
   ========================================================================== */

export type BrandOverrides = Partial<{
  /** The ONE accent color (teal in the base). Hex or any CSS color. */
  accent: string;
  accentForeground: string;
  /** Current-series chart color; defaults to accent. */
  chartPresent: string;
  /** Canvas + ink, if a vendor wants a different neutral. */
  background: string;
  foreground: string;
  /** Optional display font family override (must be loaded in layout). */
  fontDisplay: string;
}>;

export type NavItem = { label: string; href: string };

export interface SiteConfig {
  name: string;
  tagline: string;
  domain: string;
  brand: BrandOverrides;
  nav: NavItem[];
  footer: NavItem[];
}

/* -- The default vendor: the pixel-faithful base. Copy this file per site. -- */
export const siteConfig: SiteConfig = {
  name: "Marketstack Data",
  tagline: "Institutional-grade market data, built for autonomous agents.",
  domain: "example.com",
  // Empty brand = base theme. Example override for a new vendor:
  //   brand: { accent: "#2383f4", chartPresent: "#2383f4" }
  brand: {},
  nav: [
    { label: "Product", href: "#product" },
    { label: "Pricing", href: "#pricing" },
    { label: "Docs", href: "#docs" },
  ],
  footer: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

/** Build the inline style object of CSS-var overrides for <html>/<body>. */
export function brandStyle(brand: BrandOverrides): React.CSSProperties {
  const vars: Record<string, string> = {};
  if (brand.accent) {
    vars["--accent"] = brand.accent;
    vars["--positive"] = brand.accent;
    vars["--chart-present"] = brand.chartPresent ?? brand.accent;
  }
  if (brand.accentForeground) vars["--accent-foreground"] = brand.accentForeground;
  if (brand.chartPresent) vars["--chart-present"] = brand.chartPresent;
  if (brand.background) vars["--background"] = brand.background;
  if (brand.foreground) vars["--foreground"] = brand.foreground;
  if (brand.fontDisplay) vars["--font-sans"] = brand.fontDisplay;
  return vars as React.CSSProperties;
}
