import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clients, inks, inkOrder } from "@/lib/site";

/**
 * Genuine client logos presented as a specimen sheet. At rest every logo is
 * printed in a single ink so the wall reads as one system; hovering lifts a
 * logo into full colour, raises its ink stripe and reveals the name.
 * The last chip is an open invitation.
 */
/*
 * The closing tile fills whatever the last row leaves, at each breakpoint, so
 * the sheet always ends square however many clients there are. Class names are
 * literal so Tailwind can see them.
 */
const SPAN_BASE = ["col-span-3", "col-span-2", "col-span-1"]; // 3 columns
const SPAN_SM = ["sm:col-span-4", "sm:col-span-3", "sm:col-span-2", "sm:col-span-1"]; // 4 columns
const SPAN_MD = ["md:col-span-5", "md:col-span-4", "md:col-span-3", "md:col-span-2", "md:col-span-1"]; // 5 columns
const SPAN_LG = ["lg:col-span-6", "lg:col-span-5", "lg:col-span-4", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"]; // 6 columns
const SPAN_XL = ["xl:col-span-8", "xl:col-span-7", "xl:col-span-6", "xl:col-span-5", "xl:col-span-4", "xl:col-span-3", "xl:col-span-2", "xl:col-span-1"]; // 8 columns
const tileSpan = (n: number) =>
  `${SPAN_BASE[n % 3]} ${SPAN_SM[n % 4]} ${SPAN_MD[n % 5]} ${SPAN_LG[n % 6]} ${SPAN_XL[n % 8]}`;

/** Never enlarge a logo past ~1.8× its real pixels, so small artwork stays sharp. */
const MAX_UPSCALE = 1.8;

export function ClientSpecimens() {
  return (
    <ul className="grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-ink/12 bg-ink/12 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8">
      {clients.map((c, i) => {
        const ink = inks[inkOrder[i % inkOrder.length]];
        const light = c.tone === "light";
        return (
          <li
            key={c.logo}
            data-focus
            className={`group relative isolate aspect-[3/2] overflow-hidden bg-paper transition-colors duration-500 ${
              light ? "hover:bg-ink [&.is-focus]:bg-ink" : ""
            }`}
            data-reveal="fade"
            style={{ ["--d" as string]: (i % 8) * 40, ["--ink" as string]: ink.hex } as React.CSSProperties}
          >
            {/* Ink stripe: a sliver at rest, rises on hover */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 -z-10 h-1 bg-[var(--ink)] opacity-70 transition-[height,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:h-7 group-[.is-focus]:h-7 group-hover:opacity-100 group-[.is-focus]:opacity-100"
            />

            {/* Index as a corner mark, so the logo gets the full cell */}
            <span className="label absolute inset-x-2 top-1.5 flex items-center justify-between text-[0.62rem] text-mute md:inset-x-2.5 md:top-2">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <span className="chip opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-[.is-focus]:opacity-100" style={{ ["--chip" as string]: ink.hex } as React.CSSProperties} aria-hidden="true" />
            </span>

            {/* Logo area sits between the number and the stripe, so the stripe never covers it */}
            <div className="absolute inset-x-[12%] top-[18%] bottom-[28%] flex items-center justify-center">
            <div
              className="relative h-full w-full"
              style={{ maxWidth: c.w * MAX_UPSCALE, maxHeight: c.h * MAX_UPSCALE }}
            >
              <Image
                src={c.logo}
                alt={c.named === false ? "Client logo" : `${c.name} logo`}
                fill
                sizes="(min-width: 1280px) 10vw, (min-width: 1024px) 13vw, (min-width: 768px) 16vw, 26vw"
                className={`object-contain transition-[filter,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-[.is-focus]:scale-[1.06] group-hover:[filter:none] group-[.is-focus]:[filter:none] ${
                  // Light artwork: a dark silhouette at rest, its real white on the ink tile when active.
                  light
                    ? "[filter:brightness(0)_opacity(.8)]"
                    : c.tone === "faint"
                      ? "mix-blend-multiply [filter:grayscale(1)_brightness(.45)_contrast(1.6)]"
                      : "mix-blend-multiply [filter:grayscale(1)_contrast(1.15)]"
                }`}
              />
            </div>
            </div>

            {/* Name sits in the stripe, revealed on hover */}
            <span
              className="label absolute inset-x-2 bottom-0 flex h-7 translate-y-full items-center truncate text-[0.62rem] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0 group-[.is-focus]:translate-y-0 md:inset-x-2.5"
              style={{ color: ink.on }}
              aria-hidden="true"
            >
              {c.named === false ? "" : c.name}
            </span>
          </li>
        );
      })}

      <li className={tileSpan(clients.length)}>
        <Link
          href="/contact"
          data-focus
          className="@container group relative flex h-full min-h-[6.5rem] flex-col justify-between overflow-hidden bg-ink p-2.5 text-paper md:p-3"
          data-cursor="Let's talk"
          data-cursor-ink="var(--color-volt)"
        >
          {/* Signal flood on hover */}
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-bottom scale-y-0 bg-signal transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100 group-[.is-focus]:scale-y-100"
          />
          <span className="label relative flex items-center justify-between text-[0.62rem] text-paper/65 transition-colors duration-500 group-hover:text-ink/70 group-[.is-focus]:text-ink/70">
            <span>Next</span>
          </span>
          <span className="font-display relative text-[clamp(0.95rem,13cqw,2.6rem)] transition-colors duration-500 group-hover:text-ink group-[.is-focus]:text-ink">
            Your brand,
            <br />
            <span className="text-volt transition-colors duration-500 group-hover:text-ink group-[.is-focus]:text-ink">next.</span>
          </span>
          <span className="relative flex items-end justify-between gap-3">
            <span className="label flex items-center gap-1.5 text-[0.62rem] transition-colors duration-500 group-hover:text-ink group-[.is-focus]:text-ink @[11rem]:text-xs">
              Start a project <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:rotate-45 group-[.is-focus]:rotate-45" aria-hidden="true" />
            </span>
            <span className="hidden h-1.5 w-20 gap-0.5 @[16rem]:flex" aria-hidden="true">
              {inkOrder.map((k) => (
                <span key={k} className="flex-1 rounded-full" style={{ background: inks[k].hex }} />
              ))}
            </span>
          </span>
        </Link>
      </li>
    </ul>
  );
}
