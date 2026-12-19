"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { inks, process } from "@/lib/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DotField } from "./DotField";

/**
 * Five stages. On large screens with motion allowed, the section pins and the
 * stages travel horizontally as you scroll (no scroll hijacking: scroll speed
 * is untouched). Everywhere else, they stack as a vertical sequence.
 */
export function ProcessTrack() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      track.dataset.pinned = "true";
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
        gsap.set(track, { clearProps: "transform" });
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="process-title" className="grain relative overflow-hidden bg-ink text-paper">
      <DotField />
      <ol
        ref={trackRef}
        className="group relative flex flex-col data-[pinned=true]:h-[100svh] data-[pinned=true]:w-max data-[pinned=true]:flex-row data-[pinned=true]:items-stretch"
        data-pinned="false"
      >
        <li className="shell flex flex-col justify-center py-24 group-data-[pinned=true]:w-[42vw] group-data-[pinned=true]:max-w-none group-data-[pinned=true]:py-0 md:py-32">
          <SectionLabel index="CP—04" ink="cobalt" className="mb-8 text-paper/70">
            Our approach
          </SectionLabel>
          <h2 id="process-title" className="font-display text-huge">
            Five moves,
            <br />
            <span className="font-accent text-iris">one</span> direction.
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-snug text-paper/70">
            A clear, shared process, so you always know what is happening, what is next and why.
          </p>
        </li>
        {process.map((step) => {
          const ink = inks[step.ink];
          return (
            <li
              key={step.n}
              data-ink={ink.hex}
              className="relative border-t border-paper/12 group-data-[pinned=true]:w-[min(62vw,58rem)] group-data-[pinned=true]:border-t-0 group-data-[pinned=true]:border-l"
            >
              <div className="shell grid h-full gap-6 py-14 md:grid-cols-12 md:py-20 group-data-[pinned=true]:flex group-data-[pinned=true]:flex-col group-data-[pinned=true]:justify-between group-data-[pinned=true]:px-[4vw] group-data-[pinned=true]:py-[14vh]">
                <p
                  className="font-display text-[clamp(6rem,18vw,20rem)] leading-[0.78] md:col-span-5"
                  style={{ color: ink.hex }}
                  aria-hidden="true"
                >
                  {step.n}
                </p>
                <div className="md:col-span-6 md:col-start-7 group-data-[pinned=true]:max-w-xl">
                  <h3 className="font-display text-[clamp(2.6rem,5.4vw,5.5rem)]">
                    <span className="sr-only">Step {step.n}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-4 text-lg leading-snug text-paper/75 md:text-xl">{step.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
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
        <li aria-hidden="true" className="hidden group-data-[pinned=true]:block group-data-[pinned=true]:w-[8vw]" />
      </ol>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1 bg-paper/10 lg:block" aria-hidden="true">
        <div ref={barRef} className="h-full origin-left bg-gradient-to-r from-signal via-iris to-cobalt" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}
