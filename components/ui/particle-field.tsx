"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * ParticleField — the hero's generative motif: a rotating sphere of points
 * rendered to canvas. Honors prefers-reduced-motion (renders a still frame),
 * pauses when offscreen/hidden, and scales to device pixel ratio.
 *
 * Color is read from --foreground so it inverts automatically in dark mode.
 */
export function ParticleField({
  count = 1100,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Fibonacci-sphere distribution of unit points
    const pts: { x: number; y: number; z: number }[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const yy = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - yy * yy);
      const th = phi * i;
      pts.push({ x: Math.cos(th) * r, y: yy, z: Math.sin(th) * r });
    }

    let size = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      size = Math.min(rect.width, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const ink = () =>
      getComputedStyle(canvas).getPropertyValue("color").trim() || "#26251e";

    let raf = 0;
    let angle = 0;
    let running = true;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = (size * dpr) / 2.4;
      const color = ink();
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      for (const p of pts) {
        // rotate around Y axis
        const x = p.x * cosA - p.z * sinA;
        const z = p.x * sinA + p.z * cosA;
        const depth = (z + 1) / 2; // 0 (back) … 1 (front)
        const px = cx + x * R;
        const py = cy + p.y * R;
        const rad = 0.6 * dpr + depth * 1.2 * dpr;
        ctx.globalAlpha = 0.18 + depth * 0.62;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (!running) return;
      angle += 0.0016;
      render();
      raf = requestAnimationFrame(loop);
    };

    if (reduce) {
      angle = 0.5;
      render();
    } else {
      loop();
    }

    const onVis = () => {
      running = !document.hidden && !reduce;
      if (running) loop();
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("h-full w-full text-foreground", className)}
    />
  );
}
