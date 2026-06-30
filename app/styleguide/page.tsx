import { Button, ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MonoLabel } from "@/components/ui/mono-label";
import { StatBand } from "@/components/ui/stat-band";
import { DemoPanel, SearchField } from "@/components/ui/demo-panel";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Benchmark } from "@/components/blocks/benchmark";

const swatches: { name: string; var: string; fg?: string }[] = [
  { name: "background", var: "--background", fg: "var(--foreground)" },
  { name: "surface", var: "--surface", fg: "var(--foreground)" },
  { name: "foreground", var: "--foreground", fg: "var(--background)" },
  { name: "muted-foreground", var: "--muted-foreground", fg: "var(--background)" },
  { name: "primary", var: "--primary", fg: "var(--primary-foreground)" },
  { name: "accent", var: "--accent", fg: "var(--accent-foreground)" },
  { name: "border", var: "--border", fg: "var(--foreground)" },
  { name: "negative", var: "--negative", fg: "#fff" },
  { name: "info", var: "--info", fg: "#fff" },
];

const type: { label: string; cls: string; sample: string }[] = [
  { label: "Display / 700 / -0.025em", cls: "text-display", sample: "Market data, built for agents" },
  { label: "Heading / 600 / -0.025em", cls: "heading", sample: "Verified against the source" },
  { label: "Body / 400 / 1.5", cls: "text-base leading-relaxed text-muted-foreground", sample: "One API for prices, fundamentals, and filings." },
  { label: "Mono label / uppercase / tracked", cls: "mono-label", sample: "Response 200 OK" },
];

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-10">
      <MonoLabel className="mb-6 block">{title}</MonoLabel>
      {children}
    </section>
  );
}

export default function Styleguide() {
  return (
    <main className="container-content py-14">
      <div className="flex items-center justify-between">
        <div>
          <MonoLabel className="mb-2 block">Design system</MonoLabel>
          <h1 className="text-display text-foreground">Style guide</h1>
        </div>
        <ThemeToggle />
      </div>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
        The complete token + component reference. Toggle the theme to verify
        light and dark. Every site built from this kit composes these pieces.
      </p>

      <Row title="Color">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {swatches.map((s) => (
            <div key={s.name} className="overflow-hidden rounded-lg border border-border">
              <div
                className="flex h-20 items-end p-2 text-xs font-medium"
                style={{ background: `var(${s.var})`, color: s.fg }}
              >
                {s.name}
              </div>
              <div className="bg-[var(--surface)] px-2 py-1.5 font-mono text-[0.7rem] text-muted-foreground">
                {s.var}
              </div>
            </div>
          ))}
        </div>
      </Row>

      <Row title="Typography">
        <div className="space-y-7">
          {type.map((t) => (
            <div key={t.label}>
              <div className="mb-1.5 font-mono text-xs text-muted-foreground">{t.label}</div>
              <div className={t.cls}>{t.sample}</div>
            </div>
          ))}
        </div>
      </Row>

      <Row title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="accent">Accent</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <ButtonLink href="#" variant="secondary">Link as button</ButtonLink>
        </div>
      </Row>

      <Row title="Badges">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Default</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="mono">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Mono pill
          </Badge>
        </div>
      </Row>

      <Row title="Stat band">
        <StatBand
          stats={[
            { value: "20+ yrs", label: "of history" },
            { value: "75k", label: "entities" },
            { value: "<25ms", label: "latency" },
            { value: "99.99%", label: "uptime" },
          ]}
        />
      </Row>

      <Row title="Demo panel + search">
        <DemoPanel>
          <SearchField placeholder="Search a company, ticker, or CIK…" />
        </DemoPanel>
      </Row>

      <Row title="Chart + tabs (comparison)">
        <Benchmark />
      </Row>
    </main>
  );
}
