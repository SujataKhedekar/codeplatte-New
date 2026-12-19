"use client";

import { useEffect, useRef, useState } from "react";
import { inks, services } from "@/lib/site";

/**
 * Sticky category bar for the Services page. Highlights the category you are
 * reading and keeps it scrolled into view on small screens.
 */
export function ServicesIndex() {
  const [current, setCurrent] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    services.forEach((s) => {
      const el = document.getElementById(s.slug);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Keep the active chip visible in the horizontally scrolling bar.
  useEffect(() => {
    if (!current || !listRef.current) return;
    const chip = listRef.current.querySelector<HTMLElement>(`[data-slug="${current}"]`);
    const list = listRef.current;
    if (chip && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: chip.offsetLeft - 16, behavior: "smooth" });
    }
  }, [current]);

  return (
    <nav aria-label="Service categories" className="sticky top-0 z-30 border-y border-ink/15 bg-paper/90 backdrop-blur-md">
      <ul ref={listRef} className="shell label flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {services.map((s) => {
          const on = current === s.slug;
          return (
            <li key={s.slug} className="shrink-0" data-slug={s.slug}>
              <a
                href={`#${s.slug}`}
                aria-current={on ? "true" : undefined}
                className="flex items-center gap-2 rounded-full px-3 py-2.5 transition-[background-color,color,scale] duration-300 hover:bg-ink hover:text-paper active:scale-95"
                style={on ? { background: inks[s.ink].hex, color: inks[s.ink].on } : undefined}
              >
                <span
                  className="chip"
                  style={{ ["--chip" as string]: on ? inks[s.ink].on : inks[s.ink].hex } as React.CSSProperties}
                  aria-hidden="true"
                />
                {s.name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
