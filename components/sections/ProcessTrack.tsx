"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { inks, process } from "@/lib/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DotField } from "./DotField";

/**
 * Five stages.
 * - Large screens with motion allowed: the section pins and the stages travel
 *   horizontally as you scroll (scroll speed is untouched).
 * - Everywhere else (phones, tablets, reduced motion): a swipeable, snapping
 *   carousel with step dots and prev/next controls.
 */
export function ProcessTrack() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  // Pinned horizontal scroll (desktop)
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      track.dataset.pinned = "true";
      section.dataset.pinned = "true";
      setPinned(true);
      track.scrollLeft = 0;
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      ScrollTrigger.refresh();
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        track.dataset.pinned = "false";
        section.dataset.pinned = "false";
        setPinned(false);
        gsap.set(track, { clearProps: "transform" });
      };
    });
    return () => mm.revert();
  }, []);

  // Carousel: track which card is in view
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking || track.dataset.pinned === "true") return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const cards = [...track.querySelectorAll<HTMLElement>("[data-step]")];
        const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        let best = 0;
        let bestDist = Infinity;
        cards.forEach((c, i) => {
          const d = Math.abs(c.offsetLeft - pad - track.scrollLeft);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        setActive(best);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>("[data-step]");
    const target = cards[Math.max(0, Math.min(cards.length - 1, i))];
    if (!target) return;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target.offsetLeft - pad, behavior: smooth ? "smooth" : "auto" });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="process-title"
      className="group/sec grain relative overflow-hidden bg-ink pb-16 text-paper data-[pinned=true]:pb-0 md:pb-24"
      data-pinned="false"
    >
      <DotField />

      {/* Intro (carousel mode). Kept for screen readers when pinned. */}
      <div className="shell relative pt-24 pb-10 md:pt-32 md:pb-14 group-data-[pinned=true]/sec:sr-only">
        <SectionLabel ink="cobalt" className="mb-8 text-paper/70">
          Our approach
        </SectionLabel>
        <h2 id="process-title" className="font-display text-huge">
          Five moves,
          <br />
          one direction.
        </h2>
        <p className="mt-6 max-w-sm text-lg leading-snug text-paper/70">
          A clear, shared process, so you always know what is happening, what is next and why.
        </p>
      </div>

      <ol
        ref={trackRef}
        className="group relative flex snap-x snap-mandatory outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-inset scroll-px-[var(--gutter)] gap-3 overflow-x-auto overscroll-x-contain px-[var(--gutter)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[pinned=true]:h-[100svh] data-[pinned=true]:w-max data-[pinned=true]:snap-none data-[pinned=true]:items-stretch data-[pinned=true]:gap-0 data-[pinned=true]:overflow-visible data-[pinned=true]:px-0 data-[pinned=true]:pb-0"
        data-pinned="false"
        aria-label="Our five-step process"
        // Carousel mode is a scroll region: make it reachable and steerable by keyboard.
        tabIndex={pinned ? undefined : 0}
        onKeyDown={(e) => {
          if (pinned) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(active + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(active - 1);
          }
        }}
      >
        {/* Intro (pinned mode): visual duplicate travelling with the track */}
        <li aria-hidden="true" className="hidden flex-col justify-center group-data-[pinned=true]:flex group-data-[pinned=true]:w-[38vw] group-data-[pinned=true]:shrink-0 group-data-[pinned=true]:px-[var(--gutter)]">
          <SectionLabel ink="cobalt" className="mb-8 text-paper/70">
            Our approach
          </SectionLabel>
          <p className="font-display text-huge">
            Five moves,
            <br />
            one direction.
          </p>
          <p className="mt-6 max-w-sm text-lg leading-snug text-paper/70">
            A clear, shared process, so you always know what is happening, what is next and why.
          </p>
        </li>

        {process.map((step, i) => {
          const ink = inks[step.ink];
          const isActive = i === active;
          return (
            <li
              key={step.n}
              data-step
              // Active/inactive styling is a carousel concern only.
              data-active={pinned ? undefined : isActive}
              data-ink={ink.hex}
              className="relative w-[84vw] max-w-[28rem] shrink-0 snap-start rounded-sm border border-paper/12 bg-ink-2/80 transition-[opacity,transform,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] data-[active=false]:scale-[0.97] data-[active=false]:opacity-70 data-[active=true]:border-[var(--ink)] md:w-[58vw] md:max-w-[34rem] group-data-[pinned=true]:w-[min(42vw,38rem)] group-data-[pinned=true]:max-w-none group-data-[pinned=true]:scale-100 group-data-[pinned=true]:rounded-none group-data-[pinned=true]:border-y-0 group-data-[pinned=true]:border-r-0 group-data-[pinned=true]:border-paper/12 group-data-[pinned=true]:bg-transparent group-data-[pinned=true]:opacity-100"
              style={{ ["--ink" as string]: ink.hex } as React.CSSProperties}
              aria-label={`Step ${step.n} of 0${process.length}: ${step.title}`}
            >
              <div className="flex h-full flex-col gap-6 p-6 md:p-8 group-data-[pinned=true]:justify-between group-data-[pinned=true]:px-[3vw] group-data-[pinned=true]:py-[16vh]">
                <div className="flex items-start justify-between">
                  <p
                    className="font-display text-[clamp(4.5rem,18vw,7.5rem)] leading-[0.78] group-data-[pinned=true]:text-[clamp(5rem,10vw,10rem)]"
                    style={{ color: ink.hex }}
                    aria-hidden="true"
                  >
                    {step.n}
                  </p>
                  <span className="label text-paper/65 group-data-[pinned=true]:hidden" aria-hidden="true">
                    {step.n} / 0{process.length}
                  </span>
                </div>
                <div className="group-data-[pinned=true]:max-w-xl">
                  <h3 className="font-display text-[clamp(2.2rem,9vw,3.4rem)] group-data-[pinned=true]:text-[clamp(2.4rem,4vw,4.25rem)]">{step.title}</h3>
                  <p className="mt-3 leading-snug text-paper/75 md:text-lg group-data-[pinned=true]:mt-4 group-data-[pinned=true]:text-lg">{step.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {step.outputs.map((o) => (
                      <li key={o} className="label rounded-full px-3 py-1.5" style={{ background: ink.hex, color: ink.on }}>
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
        <li aria-hidden="true" className="w-px shrink-0 group-data-[pinned=true]:w-[8vw]" />
      </ol>

      {/* Carousel controls */}
      <div className="shell mt-8 flex items-center justify-between gap-6 group-data-[pinned=true]/sec:hidden">
        <div className="flex items-center gap-1" role="group" aria-label="Choose a step">
          {process.map((step, i) => (
            <button
              key={step.n}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to step ${step.n}: ${step.title}`}
              aria-current={i === active ? "step" : undefined}
              className="grid h-11 place-items-center px-1"
            >
              <span
                className="block h-1.5 rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                style={{ width: i === active ? "2.25rem" : "0.6rem", background: i === active ? inks[step.ink].hex : "rgb(243 239 231 / 0.3)" }}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="label mr-2 hidden text-paper/65 [@media(hover:none)]:inline" aria-hidden="true">
            Swipe
          </span>
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous step"
            className="grid size-11 place-items-center rounded-full border border-paper/25 transition-colors hover:border-paper active:scale-95 disabled:opacity-30"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === process.length - 1}
            aria-label="Next step"
            className="grid size-11 place-items-center rounded-full border border-paper/25 transition-colors hover:border-paper active:scale-95 disabled:opacity-30"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1 bg-paper/10 group-data-[pinned=true]/sec:block" aria-hidden="true">
        <div ref={barRef} className="h-full origin-left bg-gradient-to-r from-signal via-iris to-cobalt" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}
