"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { inks, services } from "@/lib/site";

/**
 * Four disciplines as four inks. Hovering floods a row with its ink;
 * opening it reveals the full service list, intro and a link onward.
 */
export function ServicesPalette({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const [open, setOpen] = useState<number | null>(0);
  const H = `h${headingLevel}` as "h2" | "h3";

  return (
    <ul className="border-t border-paper/15">
      {services.map((s, i) => {
        const ink = inks[s.ink];
        const isOpen = open === i;
        const panelId = `svc-panel-${s.slug}`;
        return (
          <li
            key={s.slug}
            className="svc-row border-b border-paper/15 transition-colors duration-500 hover:text-[var(--on)] data-[open=true]:text-[var(--on)]"
            data-open={isOpen}
            style={{ ["--ink" as string]: ink.hex, ["--on" as string]: ink.on } as React.CSSProperties}
          >
            <H className="m-0">
              <button
                type="button"
                className="shell grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[8rem_1fr_auto_auto] md:gap-8 md:py-9"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={(e) => {
                  setOpen(isOpen ? null : i);
                  if (isOpen) return;
                  // If a long panel above collapses, bring the tapped row back into view.
                  const row = e.currentTarget.closest("li");
                  window.setTimeout(() => {
                    const top = row?.getBoundingClientRect().top ?? 0;
                    if (row && top < 0) {
                      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                      window.scrollBy({ top: top - 80, behavior: reduce ? "auto" : "smooth" });
                    }
                  }, 450);
                }}
              >
                <span className="label flex items-center gap-2 opacity-80">
                  <span className="chip" style={{ ["--chip" as string]: isOpen ? ink.on : ink.hex } as React.CSSProperties} />
                  <span className="hidden sm:inline">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="svc-name font-display text-[clamp(2.1rem,7vw,7.5rem)]">{s.name}</span>
                <span className="label hidden opacity-85 md:block">{String(s.items.length).padStart(2, "0")} services</span>
                <span className="svc-plus grid size-11 place-items-center rounded-full border border-current/30 md:size-14">
                  <Plus className="size-5" aria-hidden="true" />
                </span>
              </button>
            </H>
            <div id={panelId} className="svc-panel" role="region" aria-label={s.name} inert={!isOpen}>
              <div>
                <div className="shell grid gap-8 pb-12 md:pb-16 lg:grid-cols-12 lg:gap-10">
                  <div className="max-w-2xl lg:col-span-4">
                    <p className="font-display-wide text-3xl md:text-4xl">{s.short}</p>
                    <p className="mt-4 max-w-md text-lg leading-snug">{s.intro}</p>
                    <Link href={`/services#${s.slug}`} className="label link-u mt-6 inline-flex items-center gap-2 py-2.5">
                      Explore {s.name} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <ol className="lg:col-span-6 lg:col-start-5 xl:col-span-5 xl:col-start-6">
                    {s.items.map((it, j) => (
                      <li
                        key={it.name}
                        className="group/item grid grid-cols-[2.25rem_1fr] items-baseline gap-x-3 border-t border-current/20 py-3 last:border-b sm:grid-cols-[2.25rem_minmax(0,1.1fr)_minmax(0,1fr)] md:py-3.5"
                      >
                        <span className="label opacity-80">{String(j + 1).padStart(2, "0")}</span>
                        <span className="font-display-wide text-xl transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/item:translate-x-1.5 xl:text-2xl">
                          {it.name}
                        </span>
                        <span className="col-start-2 text-sm leading-snug sm:col-start-3 md:text-[0.95rem]">{it.line}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="relative hidden aspect-square lg:col-span-2 lg:col-start-11 lg:block">
                    <Image src={s.image.src} alt={s.image.alt} fill sizes="16vw" className="object-contain" />
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
