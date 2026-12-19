"use client";

import { useEffect, useRef } from "react";
import { inks, inkOrder } from "@/lib/site";

type Pt = { x: number; y: number; t: number; w: number; c: string };

const LIFE = 1500; // ms a stroke stays on the paper
const COLORS = inkOrder.map((k) => inks[k].hex);

/**
 * The hero's signature interaction: moving the pointer lays down short-lived
 * strokes of the four Code Palette inks beneath the headline.
 * Idle = no animation frames. Disabled for reduced-motion visitors.
 */
export function PaintCanvas({ targetId }: { targetId: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const target = document.getElementById(targetId);
    if (!canvas || !target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let pts: Pt[] = [];
    let raf = 0;
    let running = false;
    let dist = 0;
    let colorIdx = 0;
    let last: { x: number; y: number; t: number } | null = null;
    let rect = target.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      rect = target.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(target);

    const draw = () => {
      const now = performance.now();
      pts = pts.filter((p) => now - p.t < LIFE);
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 1; i < pts.length - 1; i++) {
        const a = pts[i - 1], b = pts[i], c = pts[i + 1];
        if (b.t - a.t > 120 || c.t - b.t > 120) continue; // gap between strokes
        const age = (now - b.t) / LIFE;
        // Strokes taper away rather than fade, so overlapping caps stay solid.
        ctx.strokeStyle = b.c;
        ctx.lineWidth = Math.max(0.5, b.w * (1 - age * age));
        ctx.beginPath();
        ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
        ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
        ctx.stroke();
      }
      if (pts.length) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };

    const add = (x: number, y: number, t: number) => {
      if (last) {
        const dx = x - last.x, dy = y - last.y;
        const d = Math.hypot(dx, dy);
        if (d < 3) return;
        dist += d;
        if (dist > 260) {
          dist = 0;
          colorIdx = (colorIdx + 1) % COLORS.length;
        }
        const speed = d / Math.max(1, t - last.t);
        const w = Math.max(34, Math.min(96, 30 + speed * 22));
        pts.push({ x, y, t, w, c: COLORS[colorIdx] });
      } else {
        pts.push({ x, y, t, w: 40, c: COLORS[colorIdx] });
      }
      last = { x, y, t };
      kick();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // keep touch for scrolling
      rect = target.getBoundingClientRect();
      add(e.clientX - rect.left, e.clientY - rect.top, performance.now());
    };
    const onLeave = () => {
      last = null;
    };
    target.addEventListener("pointermove", onMove, { passive: true });
    target.addEventListener("pointerleave", onLeave);

    // Intro brush stroke hints at the interaction.
    let introRaf = 0;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const introTimer = window.setTimeout(() => {
      if (!finePointer) return;
      const start = performance.now();
      const dur = 1400;
      const w = rect.width, h = rect.height;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        const x = w * (0.08 + e * 0.84);
        const y = h * (0.62 + Math.sin(e * Math.PI * 1.6) * 0.1);
        add(x, y, now);
        if (p < 1) introRaf = requestAnimationFrame(step);
        else last = null;
      };
      introRaf = requestAnimationFrame(step);
    }, 1100);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(introRaf);
      window.clearTimeout(introTimer);
      ro.disconnect();
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerleave", onLeave);
    };
  }, [targetId]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 mix-blend-multiply" />;
}
