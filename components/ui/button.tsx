import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "accent";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium " +
  "transition-[background-color,color,box-shadow,transform] duration-[var(--dur-fast)] " +
  "ease-[var(--ease-out-quart)] focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-ring active:translate-y-px disabled:pointer-events-none disabled:opacity-50 " +
  "select-none cursor-pointer";

const variants: Record<Variant, string> = {
  // Solid dark — the primary CTA
  primary:
    "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] " +
    "border border-[var(--btn-primary-border)] shadow-[var(--shadow-xs)] " +
    "hover:bg-[var(--btn-primary-bg-hover)]",
  // Outline — secondary CTA
  secondary:
    "bg-[var(--btn-secondary-bg)] text-[var(--btn-secondary-text)] " +
    "border border-[var(--btn-secondary-border)] shadow-[var(--shadow-xs)] " +
    "hover:bg-[var(--btn-secondary-bg-hover)]",
  // Bare text
  ghost:
    "bg-transparent text-foreground border border-transparent " +
    "hover:bg-[var(--accent-surface)]",
  // Accent (teal) — use sparingly
  accent:
    "bg-accent text-accent-foreground border border-transparent shadow-[var(--shadow-xs)] " +
    "hover:brightness-95",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-8 text-sm",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

/**
 * Button — the source uses two registers: a solid near-black `primary` and a
 * hairline `secondary` outline. `accent` (teal) and `ghost` round out the set.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

/** Anchor styled as a button — same visual API, for links/CTAs. */
export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
}

export const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <a
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  ),
);
ButtonLink.displayName = "ButtonLink";
