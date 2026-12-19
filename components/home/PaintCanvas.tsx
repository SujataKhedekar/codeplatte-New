"use client";

import { useEffect, useRef } from "react";
import { inks, inkOrder } from "@/lib/site";

type Pt = { x: number; y: number; t: number; w: number; c: string };
type Stroke = { pts: Pt[]; last: { x: number; y: number; t: number } | null; dist: number; fixed?: string };

const LIFE = 1500; // ms a stroke stays on the paper
const COLORS = inkOrder.map((k) => inks[k].hex);

/**
 * The hero's signature interaction.
 * - Mouse/pen: moving lays down short-lived strokes of the four inks.
 * - Touch: tapping splashes a swirl of ink where you tap (scrolling is never blocked).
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

    const strokes = new Set<Stroke>();
    const rafs = new Set<number>();
    let raf = 0;
    let running = false;
    let colorIdx = 0;
    let pointerStroke: Stroke | null = null;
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
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const s of strokes) {
        s.pts = s.pts.filter((p) => now - p.t < LIFE);
        if (!s.pts.length && s !== pointerStroke) {
          strokes.delete(s);
          continue;
        }
        const pts = s.pts;
        for (let i = 1; i < pts.length - 1; i++) {
          const a = pts[i - 1], b = pts[i], c = pts[i + 1];
          if (b.t - a.t > 120 || c.t - b.t > 120) continue; // gap within a stroke
          const age = (now - b.t) / LIFE;
          // Strokes taper away rather than fade, so overlapping caps stay solid.
          ctx.strokeStyle = b.c;
          ctx.lineWidth = Math.max(0.5, b.w * (1 - age * age));
          ctx.beginPath();
          ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
          ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
          ctx.stroke();
        }
      }
      const live = [...strokes].some((s) => s.pts.length);
      if (live) {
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

    const newStroke = (fixed?: string): Stroke => {
      const s: Stroke = { pts: [], last: null, dist: 0, fixed };
      strokes.add(s);
      return s;
    };

    const add = (s: Stroke, x: number, y: number, t: number, widthScale = 1) => {
      let w = 40;
      if (s.last) {
        const d = Math.hypot(x - s.last.x, y - s.last.y);
        if (d < 3) return;
        if (!s.fixed) {
          s.dist += d;
          if (s.dist > 260) {
            s.dist = 0;
            colorIdx = (colorIdx + 1) % COLORS.length;
          }
        }
        const speed = d / Math.max(1, t - s.last.t);
        w = Math.max(34, Math.min(96, 30 + speed * 22));
      }
      s.pts.push({ x, y, t, w: w * widthScale, c: s.fixed ?? COLORS[colorIdx] });
      s.last = { x, y, t };
      kick();
    };

    /** Animate a programmatic stroke along path(e) for e in 0..1. */
    const animate = (path: (e: number) => [number, number], dur: number, fixed?: string, widthScale = 1) => {
      const s = newStroke(fixed);
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        const [x, y] = path(e);
        add(s, x, y, now, widthScale);
        if (p < 1) {
          const id = requestAnimationFrame(step);
          rafs.add(id);
        }
      };
      rafs.add(requestAnimationFrame(step));
    };

    const sweep = (fixed?: string) => {
      const w = rect.width, h = rect.height;
      const yBase = 0.5 + Math.random() * 0.2;
      const amp = 0.06 + Math.random() * 0.06;
      animate((e) => [w * (0.04 + e * 0.92), h * (yBase + Math.sin(e * Math.PI * 1.6) * amp)], 1300, fixed);
    };

    // Mouse / pen painting
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // touch keeps scrolling; see onDown
      rect = target.getBoundingClientRect();
      if (!pointerStroke) pointerStroke = newStroke();
      add(pointerStroke, e.clientX - rect.left, e.clientY - rect.top, performance.now());
    };
    const onLeave = () => {
      pointerStroke = null;
    };

    // Touch: a quick tap splashes a swirl of the next ink at the tap point.
    let down: { x: number; y: number; t: number } | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      down = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "touch" || !down) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      const quick = performance.now() - down.t < 400;
      down = null;
      if (moved > 10 || !quick) return; // it was a scroll, not a tap
      if ((e.target as Element | null)?.closest("a,button")) return; // let controls be controls
      rect = target.getBoundingClientRect();
      const cx = e.clientX - rect.left, cy = e.clientY - rect.top;
      colorIdx = (colorIdx + 1) % COLORS.length;
      const color = COLORS[colorIdx];
      const turns = Math.random() > 0.5 ? 1 : -1;
      animate((p) => {
        const r = 8 + p * Math.min(90, rect.width * 0.18);
        const a = p * Math.PI * 2.4 * turns;
        return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
      }, 650, color, 0.7);
      navigator.vibrate?.(8);
    };

    target.addEventListener("pointermove", onMove, { passive: true });
    target.addEventListener("pointerleave", onLeave);
    target.addEventListener("pointerdown", onDown, { passive: true });
    target.addEventListener("pointerup", onUp, { passive: true });

    // Intro brush stroke hints at the interaction (on every device).
    const introTimer = window.setTimeout(() => sweep(), 1100);

    return () => {
      cancelAnimationFrame(raf);
      rafs.forEach((id) => cancelAnimationFrame(id));
      window.clearTimeout(introTimer);
      ro.disconnect();
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerleave", onLeave);
      target.removeEventListener("pointerdown", onDown);
      target.removeEventListener("pointerup", onUp);
    };
  }, [targetId]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 mix-blend-multiply" />;
}
