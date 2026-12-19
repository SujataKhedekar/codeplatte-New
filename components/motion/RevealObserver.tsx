"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * One shared IntersectionObserver for every `[data-reveal]` and `.on-view`
 * element. Adds `.is-in` once, then stops watching. CSS does the animating,
 * so the cost is a single observer and zero per-frame work.
 */
export function RevealObserver() {
  const pathname = usePathname();
  const firstRun = useRef(true);

  useEffect(() => {
    let io: IntersectionObserver | undefined;
    let cancelled = false;
    const start = () => {
      if (!cancelled) io = observe();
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
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}

function observe(): IntersectionObserver | undefined {
  const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in), .on-view:not(.is-in)");
  if (!document.documentElement.classList.contains("motion-ok") || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-in"));
    return undefined;
  }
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
  els.forEach((el) => io.observe(el));
  return io;
}
