import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Logo — wordmark with a generic cube/isometric mark. Swap the SVG and name
 * per vendor; the layout (mark + semibold tight wordmark) stays constant.
 */
export function Logo({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M12 2.5 21 7v10l-9 4.5L3 17V7l9-4.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M3 7l9 4.5L21 7M12 11.5V21.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          opacity="0.55"
        />
      </svg>
      <span className="text-[0.95rem] font-semibold tracking-[-0.01em]">
        {name}
      </span>
    </span>
  );
}
