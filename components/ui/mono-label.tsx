import * as React from "react";
import { cn } from "@/lib/utils";

export interface MonoLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: "span" | "div" | "p";
}

/**
 * MonoLabel — the brand's signature primitive: small uppercase tracked mono
 * text. Used for legends, axis labels, status, kickers, eyebrows. This is the
 * deliberate, branded alternative to a generic uppercase eyebrow.
 */
export function MonoLabel({
  className,
  as: Tag = "span",
  ...props
}: MonoLabelProps) {
  return <Tag className={cn("mono-label", className)} {...props} />;
}
