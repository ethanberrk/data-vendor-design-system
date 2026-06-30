import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * DemoPanel — the large rounded showcase container the source wraps every
 * interactive demo in. Muted surface, 16px radius, generous padding, hairline
 * border. Compose anything inside (search, charts, code, tables).
 */
export function DemoPanel({
  className,
  inset = true,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { inset?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-[var(--surface)]",
        inset && "p-4 sm:p-6",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** A bordered text input with a leading search glyph — the source's search box. */
export function SearchField({
  placeholder = "Search…",
  className,
}: {
  placeholder?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-11 items-center gap-2.5 rounded-lg border border-border bg-background px-3.5",
        className,
      )}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-muted-foreground">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
    </div>
  );
}
