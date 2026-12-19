"use client";

import { useEffect, useRef } from "react";

/**
 * Contextual cursor for fine pointers only. The native cursor stays visible;
 * this follower appears as a small dot and expands into a labelled disc over
 * elements marked with `data-cursor="Label"` (optionally `data-cursor-ink`).
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    let x = -100, y = -100, cx = -100, cy = -100;
    let raf = 0;
    let running = false;

    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(x - cx) > 0.1 || Math.abs(y - cy) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        running = false;
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      el.dataset.visible = "true";
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      if (target) {
        el.dataset.active = "true";
        if (labelRef.current) labelRef.current.textContent = target.dataset.cursor ?? "";
        el.style.setProperty("--cursor-bg", target.dataset.cursorInk ?? "var(--color-signal)");
        el.style.color = target.dataset.cursorFg ?? "var(--color-ink)";
      } else {
        el.dataset.active = "false";
      }
      kick();
    };
    const onLeave = () => {
      el.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true" data-visible="false" data-active="false">
      <span ref={labelRef} />
    </div>
  );
}
