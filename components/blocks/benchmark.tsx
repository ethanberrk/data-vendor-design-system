"use client";

import * as React from "react";
import { Tabs } from "@/components/ui/tabs";
import { BarChart, type BarDatum } from "@/components/ui/bar-chart";

type Metric = {
  id: string;
  label: string;
  domain: [number, number];
  unit: string;
  data: BarDatum[];
};

// Illustrative sample data — replace with real benchmarks per vendor.
const METRICS: Metric[] = [
  {
    id: "accuracy",
    label: "Accuracy",
    domain: [95, 100],
    unit: "%",
    data: [
      { label: "Quotes", past: 97.5, present: 99.99 },
      { label: "Fundamentals", past: 99.2, present: 99.97 },
      { label: "Filings", past: 97.8, present: 99.99 },
      { label: "Estimates", past: 96.1, present: 99.96 },
    ],
  },
  {
    id: "latency",
    label: "Latency",
    domain: [0, 120],
    unit: "ms",
    data: [
      { label: "Quotes", past: 110, present: 18 },
      { label: "Fundamentals", past: 95, present: 24 },
      { label: "Filings", past: 88, present: 31 },
      { label: "Estimates", past: 102, present: 22 },
    ],
  },
  {
    id: "coverage",
    label: "Coverage",
    domain: [0, 100],
    unit: "%",
    data: [
      { label: "Quotes", past: 62, present: 98 },
      { label: "Fundamentals", past: 55, present: 95 },
      { label: "Filings", past: 40, present: 92 },
      { label: "Estimates", past: 48, present: 90 },
    ],
  },
];

/** Benchmark demo: tab between metrics, each rendering the comparison chart. */
export function Benchmark() {
  const [metric, setMetric] = React.useState(METRICS[0].id);
  const active = METRICS.find((m) => m.id === metric) ?? METRICS[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_280px] lg:gap-12">
      <div>
        <Tabs
          tabs={METRICS.map((m) => ({ id: m.id, label: m.label }))}
          value={metric}
          onValueChange={setMetric}
          variant="mono"
          className="mb-8"
        />
        <BarChart
          data={active.data}
          domain={active.domain}
          unit={active.unit}
          legend={{ past: "Legacy vendor", present: "Today" }}
        />
      </div>

      <aside className="lg:pt-2">
        <h3 className="text-sm font-semibold text-foreground">
          About this benchmark
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Every figure is verified against the underlying source document. We
          sample across sectors and market caps, then confirm each value by hand.
        </p>
        <h4 className="mt-6 text-sm font-semibold text-foreground">Method</h4>
        <ul className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <li>Compared against the authoritative source of record.</li>
          <li>1,000 entities sampled across 75 sectors per audit cycle.</li>
          <li>A value passes only when it matches the source exactly.</li>
        </ul>
      </aside>
    </div>
  );
}
