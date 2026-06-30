import * as React from "react";
import { cn } from "@/lib/utils";
import { MonoLabel } from "./mono-label";

export type BarDatum = { label: string; past: number; present: number };

/**
 * BarChart — the source's two-series comparison ("past vs present") with mono
 * value labels, dotted gridlines and a min/max framed Y axis. Pure SVG, no deps.
 * Values are percentages by default (`unit="%"`); set `domain` to frame the axis.
 */
export function BarChart({
  data,
  domain = [95, 100],
  unit = "%",
  legend = { past: "Baseline", present: "Today" },
  className,
}: {
  data: BarDatum[];
  domain?: [number, number];
  unit?: string;
  legend?: { past: string; present: string };
  className?: string;
}) {
  const W = 720;
  const H = 360;
  const padX = 44;
  const padTop = 28;
  const padBottom = 40;
  const plotH = H - padTop - padBottom;
  const plotW = W - padX - 12;
  const [lo, hi] = domain;
  const y = (v: number) => padTop + plotH * (1 - (v - lo) / (hi - lo));
  const groupW = plotW / data.length;
  const barW = Math.min(34, groupW / 3.4);
  const gridLines = 5;

  return (
    <div className={cn("w-full", className)}>
      {/* Legend */}
      <div className="mb-4 flex items-center gap-5">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--chart-past)]" />
          <MonoLabel>{legend.past}</MonoLabel>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--chart-present)]" />
          <MonoLabel>{legend.present}</MonoLabel>
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Comparison bar chart"
      >
        {/* Gridlines + Y labels */}
        {Array.from({ length: gridLines + 1 }, (_, i) => {
          const v = lo + ((hi - lo) * i) / gridLines;
          const yy = y(v);
          return (
            <g key={i}>
              <line
                x1={padX}
                x2={W - 12}
                y1={yy}
                y2={yy}
                stroke="var(--border)"
                strokeDasharray="2 5"
                strokeWidth="1"
              />
              <text
                x={padX - 10}
                y={yy + 3}
                textAnchor="end"
                className="fill-[var(--muted-foreground)] font-mono"
                fontSize="10"
              >
                {Math.round(v)}
                {unit}
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {data.map((d, i) => {
          const cx = padX + groupW * i + groupW / 2;
          const gap = 6;
          const x1 = cx - barW - gap / 2;
          const x2 = cx + gap / 2;
          return (
            <g key={d.label}>
              <rect
                x={x1}
                y={y(d.past)}
                width={barW}
                height={padTop + plotH - y(d.past)}
                fill="var(--chart-past)"
                rx="2"
              />
              <rect
                x={x2}
                y={y(d.present)}
                width={barW}
                height={padTop + plotH - y(d.present)}
                fill="var(--chart-present)"
                rx="2"
              />
              <text
                x={x1 + barW / 2}
                y={y(d.past) - 7}
                textAnchor="middle"
                className="fill-[var(--muted-foreground)] font-mono"
                fontSize="10"
              >
                {d.past}
                {unit}
              </text>
              <text
                x={x2 + barW / 2}
                y={y(d.present) - 7}
                textAnchor="middle"
                className="fill-[var(--chart-present)] font-mono font-semibold"
                fontSize="10"
              >
                {d.present}
                {unit}
              </text>
              <text
                x={cx}
                y={H - 14}
                textAnchor="middle"
                className="fill-[var(--muted-foreground)] font-mono"
                fontSize="10"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
