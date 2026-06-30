"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Tabs } from "./tabs";
import { MonoLabel } from "./mono-label";

export interface CodeSample {
  id: string;
  label: string;
  code: string;
}

/**
 * CodeBlock — the API request/response pair the source uses to demo the product.
 * Left: editor chrome (endpoint chip + language tabs + Run) over the request.
 * Right: a response panel with a status line and a copy button.
 *
 * Pass `samples` (one per language) and an optional `response` string.
 */
export function CodeBlock({
  endpoint = "GET /v1/data",
  samples,
  response,
  status = "200 OK",
  className,
}: {
  endpoint?: string;
  samples: CodeSample[];
  response?: string;
  status?: string;
  className?: string;
}) {
  const [lang, setLang] = React.useState(samples[0]?.id);
  const [copied, setCopied] = React.useState(false);
  const active = samples.find((s) => s.id === lang) ?? samples[0];

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className={cn("grid gap-4 lg:grid-cols-2", className)}>
      {/* Request */}
      <div className="overflow-hidden rounded-2xl border border-border bg-[var(--surface)]">
        <div className="flex items-center justify-between gap-3 px-4 pt-4">
          <span className="inline-flex h-8 items-center rounded-md border border-border bg-background px-3 font-mono text-xs text-foreground">
            {endpoint}
          </span>
          <button
            onClick={() => copy(active?.code ?? "")}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[var(--btn-primary-bg)] px-3 text-xs font-medium text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-bg-hover)]"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7L8 5Z" />
            </svg>
            Run
          </button>
        </div>
        <div className="px-2">
          <Tabs
            tabs={samples.map((s) => ({ id: s.id, label: s.label }))}
            value={lang}
            onValueChange={setLang}
            variant="mono"
          />
        </div>
        <pre className="overflow-x-auto px-4 py-4 font-mono text-[0.8125rem] leading-relaxed text-foreground">
          <code>{active?.code}</code>
        </pre>
      </div>

      {/* Response */}
      <div className="overflow-hidden rounded-2xl border border-border bg-[var(--surface)]">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5">
          <span className="inline-flex items-center gap-2">
            <MonoLabel>Response</MonoLabel>
            <span className="font-mono text-xs font-medium text-[var(--accent)]">
              {status}
            </span>
          </span>
          <button
            onClick={() => copy(response ?? "")}
            aria-label="Copy response"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {copied ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M5 15V5a2 2 0 0 1 2-2h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
        <pre className="max-h-[22rem] overflow-auto px-4 py-4 font-mono text-[0.8125rem] leading-relaxed text-muted-foreground">
          <code>{response}</code>
        </pre>
      </div>
    </div>
  );
}
