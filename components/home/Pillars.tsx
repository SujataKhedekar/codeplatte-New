"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { inks, type InkName } from "@/lib/site";

export type Pillar = { k: string; title: string; body: string; ink: InkName };

const ease = "ease-[cubic-bezier(.16,1,.3,1)]";

/**
 * The artwork stays pinned while the pillars scroll past. Whichever pillar
 * crosses the middle of the screen sets the artwork's ink, angle and caption.
 */
export function Pillars({ pillars }: { pillars: Pillar[] }) {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = inks[pillars[active].ink];

  return (
    <div className="mt-20 grid gap-12 md:mt-32 md:grid-cols-12">
      <figure className="md:sticky md:top-28 md:col-span-5 md:self-start">
        <div data-reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-paper-2 md:aspect-auto md:h-[min(72vh,44rem)]">
            {/* One glow per ink, cross-faded so the colour change is smooth */}
            {pillars.map((p, i) => (
              <span
                key={p.k}
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-1000"
                style={{
                  opacity: i === active ? 1 : 0,
                  background: `radial-gradient(circle at 50% 50%, ${inks[p.ink].hex}66, transparent 68%)`,
                }}
              />
            ))}
            <div
              className={`absolute inset-0 transition-transform duration-[1.4s] ${ease} motion-reduce:transition-none`}
              style={{ transform: `rotate(${active * 24}deg)` }}
            >
              <Image
                src="/img/home/Digitalart-1.webp"
                alt="Iridescent glass knot, a 3D render from the Code Palette studio"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-contain p-12 md:p-16"
              />
            </div>
            {/* Progress: one bar per pillar */}
            <div className="absolute inset-x-5 bottom-5 flex gap-2" aria-hidden="true">
              {pillars.map((p, i) => (
                <span key={p.k} className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
                  <span
                    className={`block h-full origin-left transition-transform duration-700 ${ease}`}
                    style={{ background: inks[p.ink].hex, transform: `scaleX(${i <= active ? 1 : 0})` }}
                  />
                </span>
              ))}
            </div>
          </div>
          <figcaption className="label mt-3 flex justify-between text-mute">
            <span>
              Fig. 0{active + 1} / 0{pillars.length}
            </span>
            <span className="flex items-center gap-2">
              <span className="chip" style={{ ["--chip" as string]: current.hex } as React.CSSProperties} aria-hidden="true" />
              {pillars[active].k}
            </span>
          </figcaption>
        </div>
      </figure>

      <ol className="flex flex-col md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
        {pillars.map((p, i) => {
          const ink = inks[p.ink];
          return (
            <li
              key={p.k}
              ref={(el) => {
                items.current[i] = el;
              }}
              data-index={i}
              data-active={i === active}
              data-reveal
              // className stays constant so React keeps the reveal observer's `is-in`
              className="group relative border-t border-ink/15 py-8 last:border-b md:flex md:min-h-[44vh] md:items-center md:py-10"
              style={{ ["--ink" as string]: ink.hex } as React.CSSProperties}
            >
              <span
                aria-hidden="true"
                className={`absolute -top-px left-0 h-[3px] w-full origin-left scale-x-0 bg-[var(--ink)] transition-transform duration-700 ${ease} group-data-[active=true]:scale-x-100`}
              />
              <div className="grid grid-cols-[2.75rem_1fr] gap-x-4 md:grid-cols-[5rem_1fr] md:gap-x-6">
                <span
                  aria-hidden="true"
                  className="font-display text-[clamp(3.5rem,6vw,6rem)] leading-[0.8] text-[var(--ink)] transition-opacity duration-500 md:opacity-30 md:group-data-[active=true]:opacity-100"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="label mb-3 flex items-center gap-2 text-mute">
                    <span className="chip" style={{ ["--chip" as string]: ink.hex } as React.CSSProperties} aria-hidden="true" />
                    {p.k}
                  </p>
                  <h3
                    className={`font-display-wide text-[clamp(1.75rem,2.8vw,2.75rem)] transition-[transform,color] duration-700 ${ease} md:text-ink/60 md:group-data-[active=true]:translate-x-2 md:group-data-[active=true]:text-ink`}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-md text-lg leading-snug text-ink/70">{p.body}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
