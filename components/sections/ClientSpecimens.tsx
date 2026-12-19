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
export function ClientSpecimens() {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-ink/12 bg-ink/12 md:grid-cols-3 lg:grid-cols-5">
      {clients.map((c, i) => {
        const ink = inks[inkOrder[i % inkOrder.length]];
        return (
          <li
            key={c.logo}
            className="group relative isolate flex aspect-[4/3] flex-col overflow-hidden bg-paper p-3 md:p-4 lg:aspect-[3/2]"
            data-reveal="fade"
            style={{ ["--d" as string]: (i % 5) * 60, ["--ink" as string]: ink.hex } as React.CSSProperties}
          >
            {/* Ink stripe: a sliver at rest, rises on hover */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 -z-10 h-1 bg-[var(--ink)] opacity-70 transition-[height,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:h-9 group-hover:opacity-100 md:group-hover:h-10"
            />

            <span className="label flex items-center justify-between text-mute">
              <span>CP—{101 + i}</span>
              <span className="chip opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ ["--chip" as string]: ink.hex } as React.CSSProperties} aria-hidden="true" />
            </span>

            <div className="relative mx-auto my-auto h-[58%] w-[82%]">
              <Image
                src={c.logo}
                alt={`${c.name} logo`}
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 768px) 26vw, 42vw"
                className="object-contain mix-blend-multiply [filter:grayscale(1)_contrast(1.15)] transition-[filter,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-hover:[filter:none]"
              />
            </div>

            {/* Name sits in the stripe, revealed on hover */}
            <span
              className="label absolute inset-x-3 bottom-0 flex h-9 translate-y-full items-center truncate transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0 md:inset-x-4 md:h-10"
              style={{ color: ink.on }}
              aria-hidden="true"
            >
              {c.name}
            </span>
          </li>
        );
      })}

      <li className="col-span-1 md:col-span-2">
        <Link
          href="/contact"
          className="group relative flex h-full min-h-full flex-col justify-between overflow-hidden bg-ink p-3 text-paper md:p-4"
          data-cursor="Let's talk"
          data-cursor-ink="var(--color-volt)"
        >
          {/* Signal flood on hover */}
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-bottom scale-y-0 bg-signal transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100"
          />
          <span className="label relative flex items-center justify-between text-paper/60 transition-colors duration-500 group-hover:text-ink/70">
            <span>CP—{101 + clients.length}</span>
            <span className="hidden sm:inline">Open slot</span>
          </span>
          <span className="font-display relative text-[clamp(1.35rem,3.4vw,3.4rem)] transition-colors duration-500 group-hover:text-ink">
            Your brand,
            <br />
            <span className="font-accent text-volt transition-colors duration-500 group-hover:text-ink">next.</span>
          </span>
          <span className="relative flex items-end justify-between gap-4">
            <span className="label flex items-center gap-2 transition-colors duration-500 group-hover:text-ink">
              Start a project <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            </span>
            <span className="hidden h-2 w-24 gap-0.5 sm:flex md:w-32" aria-hidden="true">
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
