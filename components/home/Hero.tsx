import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { inks, services, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { PaintCanvas } from "./PaintCanvas";
import { HeroFx } from "./HeroFx";

const HERO_ID = "hero";

export function Hero() {
  const ticker = services.flatMap((s) => s.items.map((i) => ({ name: i.name, ink: s.ink })));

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
        <div data-speed="1.6" className="absolute -right-[10vw] top-[19%] w-[34vw] max-w-[620px] md:right-[3vw] md:top-[9%] md:w-[24vw] lg:top-[20%] lg:w-[28vw]">
          <div data-depth="0.9" className="hero-obj">
            <Image src="/img/hero/03_hero-img.webp" alt="" width={700} height={704} priority sizes="(min-width: 768px) 28vw, 36vw" className="hero-float h-auto w-full" />
          </div>
        </div>
        <div data-speed="0.8" className="absolute left-[40vw] bottom-[20%] hidden w-[12vw] max-w-[220px] lg:block">
          <div data-depth="-0.6" className="hero-obj">
            <Image src="/img/home/cta-img-02.webp" alt="" width={600} height={601} sizes="22vw" className="hero-float alt h-auto w-full" />
          </div>
        </div>
      </div>

      <div className="shell relative z-10 flex flex-1 flex-col">
        <div className="label flex items-start justify-between gap-6 pt-6 md:pt-10">
          <p className="max-w-[12.5rem] sm:max-w-[16rem]">
            <span className="text-mute">CP—00 /</span> Creative digital agency, {site.address.locality}
          </p>
          <p className="hidden text-right lg:block">
            <span className="text-mute">Est.</span> {site.foundingDate}
            <br />
            <span className="text-mute">Brand · Web · Growth</span>
          </p>
        </div>

        <h1 id="hero-title" data-hero-title className="font-display rise text-mega mt-[7vh] md:mt-[5vh]">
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
            <span className="font-accent hero-word-accent pl-[0.6em] text-[1.08em] leading-[0.82] md:pl-[1.4em]">impossible</span>
          </span>
          <span className="line-mask" style={{ ["--i" as string]: 3 } as React.CSSProperties}>
            <span>to ignore.</span>
          </span>
        </h1>

        <div className="mt-auto grid gap-8 pb-8 pt-10 md:grid-cols-12 md:items-end md:pb-10">
          <div className="md:col-span-6 lg:col-span-5" data-reveal style={{ ["--d" as string]: 700 } as React.CSSProperties}>
            <p className="text-lead max-w-xl">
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
          </div>
        </div>
      </div>

      {/* Capability ticker */}
      <div className="marquee-wrap relative z-10 overflow-hidden border-y border-ink/15 bg-paper/70 py-3.5 backdrop-blur-sm" aria-label="Capabilities">
        <ul className="marquee label" style={{ ["--dur" as string]: "70s" } as React.CSSProperties}>
          {[0, 1].map((dup) =>
            ticker.map((t) => (
              <li key={`${dup}-${t.name}`} className="flex items-center gap-3 px-5 whitespace-nowrap" aria-hidden={dup === 1 ? true : undefined}>
                <span className="chip" style={{ ["--chip" as string]: inks[t.ink].hex } as React.CSSProperties} />
                {t.name}
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
