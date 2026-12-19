"use client";

import { useEffect, useRef } from "react";

const GAP = 34; // px between dots
const REACH = 190; // pointer influence radius
const RIPPLE_LIFE = 900; // ms

/**
 * Background dot grid for the parent section. Dots near the pointer swell,
 * move aside and take the ink of the `[data-ink]` element under it; a click
 * sends out a ripple. Only animates while something is changing.
 */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0, h = 0, raf = 0;
    let client: { x: number; y: number } | null = null; // viewport coords
    let x = 0, y = 0, power = 0;
    let ink = "#f3efe7";
    let ripples: { x: number; y: number; t: number; ink: string }[] = [];

    const draw = () => {
      raf = 0;
      const now = performance.now();
      const rect = canvas.getBoundingClientRect();
      // Re-read each frame: the steps slide under a still pointer while scrolling.
      const inside = !!client && client.y >= rect.top && client.y <= rect.bottom;
      let tx = x, ty = y;
      if (client && inside) {
        tx = client.x - rect.left;
        ty = client.y - rect.top;
        const under = document.elementFromPoint(client.x, client.y)?.closest<HTMLElement>("[data-ink]");
        ink = under?.dataset.ink ?? "#f3efe7";
        if (power < 0.01) { x = tx; y = ty; }
      }
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      power += ((inside ? 1 : 0) - power) * 0.1;
      ripples = ripples.filter((r) => now - r.t < RIPPLE_LIFE);

      ctx.clearRect(0, 0, w, h);
      for (let gy = GAP / 2; gy < h; gy += GAP) {
        for (let gx = GAP / 2; gx < w; gx += GAP) {
          const dx = gx - x, dy = gy - y;
          const d = Math.hypot(dx, dy) || 1;
          let k = Math.max(0, 1 - d / REACH) ** 2 * power;
          let color = ink;
          for (const r of ripples) {
            const age = (now - r.t) / RIPPLE_LIFE;
            const band = 1 - Math.abs(Math.hypot(gx - r.x, gy - r.y) - age * 520) / 46;
            const v = Math.max(0, band) * (1 - age);
            if (v > k) { k = v; color = r.ink; }
          }
          const push = k * 14;
          ctx.globalAlpha = 0.13 + k * 0.87;
          ctx.fillStyle = k > 0.02 ? color : "#f3efe7";
          ctx.beginPath();
          ctx.arc(gx + (dx / d) * push, gy + (dy / d) * push, 1.2 + k * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const settling = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 || Math.abs((inside ? 1 : 0) - power) > 0.005;
      if (settling || ripples.length) kick();
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      kick();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // keep touch for scrolling
      client = { x: e.clientX, y: e.clientY };
      kick();
    };
    const onLeave = () => {
      client = null;
      kick();
    };
    const onDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const under = (e.target as Element).closest<HTMLElement>("[data-ink]");
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        t: performance.now(),
        ink: under?.dataset.ink ?? "#f3efe7",
      });
      kick();
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", kick, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", kick);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
