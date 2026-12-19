import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { inks, inkOrder, services, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { PaintCanvas } from "./PaintCanvas";
import { HeroFx } from "./HeroFx";

const HERO_ID = "hero";

export function Hero() {
  return (
    <section
      id={HERO_ID}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[88svh] flex-col md:min-h-[100svh] overflow-hidden pt-[var(--header-h)]"
      data-cursor="Paint"
      data-cursor-ink="var(--color-ink)"
      data-cursor-fg="var(--color-paper)"
    >
      <PaintCanvas targetId={HERO_ID} />
      <HeroFx targetId={HERO_ID} />

      {/* Floating chrome objects (existing brand imagery) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <div data-speed="1.6" className="absolute -right-[6vw] top-[12%] w-[28vw] max-w-[620px] md:right-[3vw] md:top-[9%] md:w-[24vw] lg:top-[11%] lg:w-[21vw]">
          <div data-depth="0.9" className="hero-obj">
            <Image src="/img/hero/03_hero-img.webp" alt="" width={700} height={704} priority sizes="(min-width: 1024px) 21vw, (min-width: 768px) 24vw, 34vw" className="hero-float h-auto w-full" />
          </div>
        </div>
      </div>

      <div className="shell relative z-10 flex flex-1 flex-col">
        <div className="label flex items-start justify-between gap-6 pt-6 md:pt-10">
          <p className="max-w-[12.5rem] sm:max-w-[16rem]">
            Creative digital agency, {site.address.locality}
          </p>
        </div>

        <div className="flex flex-1 flex-col lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-8 lg:pb-10">
        <h1 id="hero-title" data-hero-title className="font-display rise text-mega mt-[7vh] md:mt-[5vh] lg:col-span-8 lg:mt-[4vh]">
          <span className="line-mask" style={{ ["--i" as string]: 0 } as React.CSSProperties}>
            <span>We make</span>
          </span>
          <span className="line-mask" style={{ ["--i" as string]: 1 } as React.CSSProperties}>
            <span className="flex items-center gap-[0.12em]">
              brands
              <span data-depth="0.35" className="relative inline-block h-[0.74em] w-[1.5em] translate-y-[-0.02em] overflow-hidden rounded-full bg-ink align-middle" aria-hidden="true">
                <Image src="/img/hero/02_hero-img.webp" alt="" width={700} height={798} priority sizes="25vw" className="absolute left-1/2 top-[8%] h-[130%] w-auto -translate-x-1/2 object-contain" />
              </span>
            </span>
          </span>
          <span className="line-mask" style={{ ["--i" as string]: 2 } as React.CSSProperties}>
            <span className="font-accent hero-word-accent pl-[0.6em] text-[1.08em] leading-[0.82] md:pl-[1.4em] lg:pl-[0.8em] xl:pl-[1.4em]">impossible</span>
          </span>
          <span className="line-mask" style={{ ["--i" as string]: 3 } as React.CSSProperties}>
            <span>to ignore.</span>
          </span>
        </h1>

        <div className="mt-auto grid gap-8 pb-8 pt-10 md:grid-cols-12 md:items-end md:pb-10 lg:col-span-4 lg:mt-0 lg:block lg:p-0">
          <div className="md:col-span-7" data-reveal style={{ ["--d" as string]: 700 } as React.CSSProperties}>
            <p className="text-lead max-w-xl lg:text-[1.3rem]">
              Strategy, creativity and technology, mixed by one team into brands, websites and campaigns that move businesses forward.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Button href="/contact">Start a project</Button>
              </Magnetic>
              <a href="#work" className="label link-u inline-flex items-center gap-2 py-2">
                See who we work with <ArrowDown className="size-3.5" aria-hidden="true" />
              </a>
            </div>
            {/* Touch hint: the hero paints on tap (see PaintCanvas). */}
            <p className="label mt-6 flex items-center gap-2 text-mute motion-reduce:hidden [@media(hover:hover)]:hidden" aria-hidden="true">
              <span className="flex gap-1">
                {inkOrder.map((k) => (
                  <span key={k} className="chip size-2" style={{ ["--chip" as string]: inks[k].hex } as React.CSSProperties} />
                ))}
              </span>
              Tap anywhere to paint
            </p>
          </div>
        </div>
        </div>
      </div>

      {/* Base row: the four disciplines, each in its ink */}
      <nav aria-label="Disciplines" className="relative z-10 border-t border-ink/15 bg-paper/80 backdrop-blur-sm">
        <ul className="shell grid grid-cols-2 md:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.slug} className={`border-ink/15 ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
              <Link
                href={`/services#${s.slug}`}
                className={`group flex items-center justify-between gap-3 py-4 pr-3 md:py-5 ${i === 0 ? "pl-0" : i === 2 ? "pl-0 md:pl-4" : "pl-4"}`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="chip transition-transform duration-500 group-hover:scale-150" style={{ ["--chip" as string]: inks[s.ink].hex } as React.CSSProperties} aria-hidden="true" />
                  <span className="text-sm font-medium tracking-tight md:text-base">{s.name}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 opacity-40 transition-[opacity,transform] duration-500 group-hover:rotate-45 group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
