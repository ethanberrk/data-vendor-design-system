import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "outline" | "accent" | "mono";

const variants: Record<Variant, string> = {
  default: "bg-[var(--surface)] text-foreground border border-border",
  outline: "bg-transparent text-foreground border border-border-strong",
  accent: "bg-accent-soft text-foreground border border-transparent",
  // The pill used for "BACKED BY ___": mono, uppercase, tracked
  mono:
    "bg-[var(--surface)] text-muted-foreground border border-border " +
    "font-mono uppercase tracking-[var(--tracking-label)]",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

/** Small pill. Use `mono` for the brand's signature tracked-uppercase chip. */
export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium leading-none",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
