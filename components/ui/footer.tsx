import * as React from "react";
import type { NavItem } from "@/lib/site.config";

/**
 * Footer — centered, quiet, pipe-separated links with a copyright. Mirrors the
 * source's minimal footer. Year is rendered server-side at build/request time.
 */
export function Footer({
  name,
  links,
  year = new Date().getFullYear(),
}: {
  name: string;
  links: NavItem[];
  year?: number;
}) {
  return (
    <footer className="border-t border-border">
      <div className="container-content flex flex-col items-center gap-3 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-center">
        <ul className="flex items-center gap-3">
          {links.map((l, i) => (
            <React.Fragment key={l.label}>
              {i > 0 ? <li aria-hidden="true" className="text-border">|</li> : null}
              <li>
                <a href={l.href} className="transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            </React.Fragment>
          ))}
          <li aria-hidden="true" className="text-border">|</li>
          <li>
            {name} © {year}
          </li>
        </ul>
      </div>
    </footer>
  );
}
