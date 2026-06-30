import * as React from "react";
import { cn } from "@/lib/utils";

export type Stat = { value: string; label: string };

/**
 * StatBand — row of metrics separated by hairline rules. The source marks each
 * stat with a 1px leading rule; we keep it at exactly 1px (a deliberate divider,
 * not a decorative side-stripe) and let it wrap responsibly.
 */
export function StatBand({
  stats,
  className,
}: {
  stats: Stat[];
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4",
        className,
      )}
    >
      {stats.map((s) => (
        <div key={s.label} className="border-l border-border pl-4">
          <dt className="text-lg font-semibold tracking-[-0.01em] text-foreground tabular-nums">
            {s.value}
          </dt>
          <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}
