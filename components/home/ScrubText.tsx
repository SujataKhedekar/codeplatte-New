"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Words fill from faint to full ink as the paragraph scrolls through the
 * viewport. Children must contain `.w` spans (see <Words>). Without JS or
 * with reduced motion the text is simply fully visible.
 */
export function ScrubText({ children, className = "", as: Tag = "p" }: { children: ReactNode; className?: string; as?: "p" | "h2" }) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll(".w"),
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: 0.6 },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Splits a string into word spans for <ScrubText>. */
export function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className={`w ${className}`}>
          {w}{" "}
        </span>
      ))}
    </>
  );
}
