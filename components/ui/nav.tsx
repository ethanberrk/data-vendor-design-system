"use client";

import * as React from "react";
import { Logo } from "./logo";
import { ButtonLink } from "./button";
import { ThemeToggle } from "./theme-toggle";
import type { NavItem } from "@/lib/site.config";

/**
 * Nav — sticky top bar: logo · centered links · actions. Collapses to a
 * disclosure menu under md. Matches the source's airy, borderless header that
 * gains a hairline + blur once you scroll.
 */
export function Nav({
  name,
  items,
  cta = { label: "Get started", href: "#" },
  secondary = { label: "Sign in", href: "#" },
}: {
  name: string;
  items: NavItem[];
  cta?: NavItem;
  secondary?: NavItem;
}) {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "sticky top-0 z-[var(--z-sticky)] transition-colors duration-300 " +
        (scrolled
          ? "border-b border-border bg-[color-mix(in_oklab,var(--background)_82%,transparent)] backdrop-blur-md"
          : "border-b border-transparent")
      }
    >
      <nav className="container-wide flex h-16 items-center justify-between gap-6">
        <a href="#" className="text-foreground" aria-label={name}>
          <Logo name={name} />
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {items.map((it) => (
            <li key={it.label}>
              <a
                href={it.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <ButtonLink href={secondary.href} variant="secondary" size="sm">
            {secondary.label}
          </ButtonLink>
          <ButtonLink href={cta.href} variant="primary" size="sm">
            {cta.label}
          </ButtonLink>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-foreground"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-border bg-background md:hidden">
          <ul className="container-wide flex flex-col gap-1 py-3">
            {items.map((it) => (
              <li key={it.label}>
                <a
                  href={it.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-2 text-sm text-foreground hover:bg-[var(--accent-surface)]"
                >
                  {it.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex gap-2 px-2">
              <ButtonLink href={secondary.href} variant="secondary" size="sm" className="flex-1">
                {secondary.label}
              </ButtonLink>
              <ButtonLink href={cta.href} variant="primary" size="sm" className="flex-1">
                {cta.label}
              </ButtonLink>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
