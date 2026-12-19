"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clients as allClients, inks, inkOrder } from "@/lib/site";

// Unconfirmed names stay out of the typographic wall (their logos still appear on /works).
const clients = allClients.filter((c) => c.named !== false);

/**
 * Client names set as one continuous typographic wall.
 * - Fine pointers: hovering a name floats its logo on an ink card beside the cursor.
 * - Touch: tapping a name pops the same card at the tap point, then it tucks away
 *   after a moment or as soon as you scroll.
 */
export function WorkIndex() {
  const [active, setActive] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0, raf: 0 });
  const hideTimer = useRef(0);

  // Touch: hide the card when the page scrolls.
  useEffect(() => {
    const onScroll = () => setActive((a) => (a !== null && !window.matchMedia("(hover: hover)").matches ? null : a));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(hideTimer.current);
    };
  }, []);

  const onTap = (e: React.PointerEvent, i: number) => {
    if (e.pointerType === "mouse") return;
    const el = previewRef.current;
    if (el) {
      const x = Math.min(Math.max(e.clientX - 128, 12), window.innerWidth - 268);
      const y = Math.min(Math.max(e.clientY - 200, 12), window.innerHeight - 190);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    setActive(i);
    navigator.vibrate?.(8);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setActive(null), 2200);
  };

  useEffect(() => {
    const el = previewRef.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const p = pos.current;
    const loop = () => {
      p.cx += (p.x - p.cx) * 0.16;
      p.cy += (p.y - p.cy) * 0.16;
      el.style.transform = `translate3d(${p.cx}px, ${p.cy}px, 0)`;
      p.raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      p.x = e.clientX + 24;
      p.y = e.clientY - 90;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    p.raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(p.raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const current = active !== null ? clients[active] : null;
  const ink = active !== null ? inks[inkOrder[active % 4]] : inks.signal;

  return (
    <>
      <p
        className="work-wall font-display text-[clamp(1.9rem,4.6vw,5rem)] leading-[0.98]"
        data-active={active !== null}
        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
      >
        {clients.map((c, i) => (
          <span key={c.name}>
            <span
              className="work-name inline cursor-default select-none"
              data-on={active === i}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerUp={(e) => onTap(e, i)}
            >
              {c.name}
            </span>
            {i < clients.length - 1 && (
              <span aria-hidden="true" className="mx-[0.18em] inline-block size-[0.32em] -translate-y-[0.12em] rounded-full align-middle" style={{ background: inks[inkOrder[i % 4]].hex }} />
            )}
          </span>
        ))}
      </p>
      <div ref={previewRef} className="work-preview" data-visible={current !== null} aria-hidden="true">
        <div className="work-preview-card flex h-44 w-64 flex-col justify-between rounded-sm p-3 shadow-2xl" style={{ background: ink.hex, color: ink.on }}>
          <span className="label">Client</span>
          <div className={`relative mx-auto h-20 w-44 rounded-sm p-2 ${current?.tone === "light" ? "bg-ink" : "bg-paper"}`}>
            {current && <Image src={current.logo} alt="" fill sizes="176px" className="object-contain p-2" />}
          </div>
          <span className="label truncate">{current?.name ?? ""}</span>
        </div>
      </div>
    </>
  );
}
