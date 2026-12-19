"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clients, inks, inkOrder } from "@/lib/site";

/**
 * Client names set as one continuous typographic wall. On fine pointers,
 * hovering a name floats its logo on an ink card beside the cursor.
 */
export function WorkIndex() {
  const [active, setActive] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0, raf: 0 });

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
      <p className="work-wall font-display text-[clamp(2.2rem,6.4vw,7rem)] leading-[0.95]" onPointerLeave={() => setActive(null)}>
        {clients.map((c, i) => (
          <span key={c.name}>
            <span className="work-name inline cursor-default" onPointerEnter={() => setActive(i)}>
              {c.name}
            </span>
            {i < clients.length - 1 && (
              <span aria-hidden="true" className="mx-[0.18em] inline-block size-[0.32em] -translate-y-[0.12em] rounded-full align-middle" style={{ background: inks[inkOrder[i % 4]].hex }} />
            )}
          </span>
        ))}
      </p>
      <div ref={previewRef} className="work-preview hidden md:block" data-visible={current !== null} aria-hidden="true">
        <div className="work-preview-card flex h-44 w-64 flex-col justify-between rounded-sm p-3 shadow-2xl" style={{ background: ink.hex, color: ink.on }}>
          <span className="label">{ink.code}</span>
          <div className="relative mx-auto h-20 w-44 rounded-sm bg-paper p-2">
            {current && <Image src={current.logo} alt="" fill sizes="176px" className="object-contain p-2" />}
          </div>
          <span className="label truncate">{current?.name ?? ""}</span>
        </div>
      </div>
    </>
  );
}
