"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Two shared IntersectionObservers, no per-frame work:
 *
 * 1. Reveal — `[data-reveal]` and `.on-view` get `.is-in` once, when scrolled into view.
 * 2. Focus (touch devices only) — `[data-focus]` gets `.is-focus` while it sits in the
 *    middle band of the screen, so effects that are hover-driven on desktop play as you
 *    scroll on phones and tablets. Style with `group-[.is-focus]:…` next to `group-hover:…`.
 */
export function RevealObserver() {
  const pathname = usePathname();
  const firstRun = useRef(true);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      if (!cancelled) cleanup = observe();
    };

    // On first load, wait until the document has loaded and the main thread is
    // idle so server-rendered nodes are never mutated before React hydrates them.
    if (firstRun.current) {
      firstRun.current = false;
      const idle = () => {
        if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(start, { timeout: 600 });
        else setTimeout(start, 200);
      };
      if (document.readyState === "complete") idle();
      else window.addEventListener("load", idle, { once: true });
    } else {
      start();
    }

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pathname]);

  return null;
}

function observe(): () => void {
  const observers: IntersectionObserver[] = [];
  const motionOk = document.documentElement.classList.contains("motion-ok") && "IntersectionObserver" in window;

  // 1. Reveal
  const reveal = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in), .on-view:not(.is-in)");
  // Without motion, nothing is hidden (the hiding CSS is scoped to `.motion-ok`),
  // so leave the DOM untouched rather than racing React's hydration.
  if (motionOk) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    reveal.forEach((el) => io.observe(el));
    observers.push(io);
  }

  // 2. Focus — touch / no-hover devices only.
  if ("IntersectionObserver" in window && window.matchMedia("(hover: none)").matches) {
    const focus = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle("is-focus", e.isIntersecting);
      },
      { rootMargin: "-43% 0px -43% 0px", threshold: 0 },
    );
    document.querySelectorAll<HTMLElement>("[data-focus]").forEach((el) => focus.observe(el));
    observers.push(focus);
  }

  return () => observers.forEach((o) => o.disconnect());
}
