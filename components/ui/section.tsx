import * as React from "react";
import { cn } from "@/lib/utils";
import { MonoLabel } from "./mono-label";

/** Full-width section with consistent vertical rhythm. */
export function Section({
  className,
  width = "content",
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & { width?: "content" | "wide" }) {
  return (
    <section className={cn("section", className)} {...props}>
      <div className={width === "wide" ? "container-wide" : "container-content"}>
        {children}
      </div>
    </section>
  );
}

/**
 * SectionHeading — heading + optional eyebrow (mono) + supporting copy.
 * Eyebrow is opt-in, never reflexive; pass it only when it carries meaning.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? <MonoLabel className="mb-3 block">{eyebrow}</MonoLabel> : null}
      <h2 className="heading text-foreground">{title}</h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
