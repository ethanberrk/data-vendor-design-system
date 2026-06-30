import { siteConfig } from "@/lib/site.config";
import { Nav } from "@/components/ui/nav";
import { Footer } from "@/components/ui/footer";
import { Section, SectionHeading } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { StatBand } from "@/components/ui/stat-band";
import { DemoPanel, SearchField } from "@/components/ui/demo-panel";
import { MonoLabel } from "@/components/ui/mono-label";
import { ParticleField } from "@/components/ui/particle-field";
import { CodeBlock, type CodeSample } from "@/components/ui/code-block";
import { Benchmark } from "@/components/blocks/benchmark";

const stats = [
  { value: "20+ yrs", label: "of history" },
  { value: "75k", label: "entities covered" },
  { value: "<25ms", label: "median latency" },
  { value: "99.99%", label: "uptime" },
];

const samples: CodeSample[] = [
  {
    id: "python",
    label: "Python",
    code: `import requests

res = requests.get(
    "https://api.example.com/v1/financials",
    params={"ticker": "AAPL", "period": "annual"},
    headers={"Authorization": "Bearer $KEY"},
)
data = res.json()`,
  },
  {
    id: "typescript",
    label: "TypeScript",
    code: `const res = await fetch(
  "https://api.example.com/v1/financials?ticker=AAPL&period=annual",
  { headers: { Authorization: \`Bearer \${process.env.KEY}\` } },
);
const data = await res.json();`,
  },
  {
    id: "curl",
    label: "cURL",
    code: `curl https://api.example.com/v1/financials \\
  -G -d ticker=AAPL -d period=annual \\
  -H "Authorization: Bearer $KEY"`,
  },
];

const response = `{
  "financials": {
    "ticker": "AAPL",
    "period": "annual",
    "fiscal_year": "FY2025",
    "currency": "USD",
    "revenue": 416161000000,
    "gross_profit": 195201000000,
    "operating_income": 133050000000,
    "net_income": 112010000000,
    "source_url": "https://sec.gov/Archives/..."
  }
}`;

export default function Home() {
  const { name, nav, footer } = siteConfig;

  return (
    <>
      <Nav name={name} items={nav} cta={{ label: "Get started", href: "#" }} secondary={{ label: "Sign in", href: "#" }} />

      <main>
        {/* Hero */}
        <Section width="wide" className="pt-10 md:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge variant="mono" className="mb-7">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Now in general availability
              </Badge>
              <h1 className="text-display text-foreground">
                Market data,
                <br />
                built for agents
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
                {siteConfig.tagline} One API for prices, fundamentals, and
                filings — clean, fast, and verified to the source.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#" variant="secondary" size="lg">
                  Read the docs
                </ButtonLink>
                <ButtonLink href="#" variant="primary" size="lg">
                  Get an API key
                </ButtonLink>
              </div>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[460px]">
              <ParticleField />
            </div>
          </div>
        </Section>

        {/* Intro + stats */}
        <Section>
          <SectionHeading
            eyebrow="Why us"
            title="Institutional-grade data, agent-native delivery"
            description="For decades market infrastructure was built for humans clicking dashboards. We built the layer designed for autonomous systems."
          />
          <StatBand stats={stats} className="mt-10" />
        </Section>

        {/* Search demo */}
        <Section>
          <SectionHeading
            eyebrow="Discover"
            title="Search thousands of assets in milliseconds"
            description="Resolve tickers, entities, and identifiers with a single typo-tolerant endpoint."
          />
          <DemoPanel className="mt-8">
            <SearchField placeholder="Search a company, ticker, or CIK…" />
            <div className="mt-4 space-y-1.5 font-mono text-sm text-muted-foreground">
              <div className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-background">
                <span className="text-foreground">AAPL</span> Apple Inc.
                <span className="ml-auto text-xs">NASDAQ</span>
              </div>
              <div className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-background">
                <span className="text-foreground">MSFT</span> Microsoft Corp.
                <span className="ml-auto text-xs">NASDAQ</span>
              </div>
              <div className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-background">
                <span className="text-foreground">NVDA</span> NVIDIA Corp.
                <span className="ml-auto text-xs">NASDAQ</span>
              </div>
            </div>
          </DemoPanel>
        </Section>

        {/* Benchmark */}
        <Section>
          <SectionHeading
            eyebrow="Single source of truth"
            title="Verified against the underlying filings"
            description="Every value is checked against the source document — earnings releases, filings, and transcripts."
          />
          <div className="mt-10">
            <Benchmark />
          </div>
        </Section>

        {/* API */}
        <Section>
          <SectionHeading
            eyebrow="Developer experience"
            title="Clean, effortless APIs"
            description="Make your first request in seconds. Leave the data wrangling to us."
          />
          <div className="mt-8">
            <CodeBlock
              endpoint="GET /v1/financials"
              samples={samples}
              response={response}
              status="200 OK"
            />
          </div>
        </Section>

        {/* CTA */}
        <Section>
          <div className="flex flex-col items-start gap-6">
            <div>
              <MonoLabel className="mb-3 block">Start building</MonoLabel>
              <h2 className="heading text-foreground">Ship your first query today</h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                Free access to core tickers. Upgrade anytime for full market
                coverage.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#" variant="secondary" size="lg">
                Sign in
              </ButtonLink>
              <ButtonLink href="#" variant="primary" size="lg">
                Create account
              </ButtonLink>
            </div>
          </div>
        </Section>
      </main>

      <Footer name={name} links={footer} />
    </>
  );
}
