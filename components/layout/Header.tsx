"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { inks, inkOrder, nav, site, socialLinks } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Scroll state: solid background after leaving the top, hide on scroll down.
  // Uses distance travelled in one direction (hysteresis) rather than per-frame
  // deltas: on phones, momentum scrolling slows to a few px per frame and iOS
  // rubber-banding reverses direction briefly, which made a per-frame check
  // toggle the header on and off (flicker).
  useEffect(() => {
    const THRESHOLD = 60; // px of travel in one direction before hiding/showing
    const TOP_ZONE = 160; // always visible near the top
    let lastY = window.scrollY;
    let travel = 0; // + down, − up, reset on direction change
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const y = window.scrollY;
        // Ignore overscroll bounce (iOS reports y < 0 or y > max while rubber-banding).
        if (y < 0 || y > max) return;

        setScrolled(y > 24);

        const delta = y - lastY;
        lastY = y;
        if (delta === 0) return;
        travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;

        if (y <= TOP_ZONE) setHidden(false);
        else if (travel > THRESHOLD) setHidden(true);
        else if (travel < -THRESHOLD) setHidden(false);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = useCallback(() => {
    const btn = btnRef.current;
    if (btn && overlayRef.current) {
      const r = btn.getBoundingClientRect();
      overlayRef.current.style.setProperty("--ox", `${r.left + r.width / 2}px`);
      overlayRef.current.style.setProperty("--oy", `${r.top + r.height / 2}px`);
    }
    setOpen((o) => !o);
  }, []);

  // Body scroll lock, Esc to close, focus management, simple focus trap.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const overlay = overlayRef.current;
    const first = overlay?.querySelector<HTMLElement>("a");
    const t = window.setTimeout(() => first?.focus({ preventScroll: true }), 400);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !overlay) return;
      const focusables = [btnRef.current, ...overlay.querySelectorAll<HTMLElement>("a,button")].filter(Boolean) as HTMLElement[];
      const idx = focusables.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && idx <= 0) {
        e.preventDefault();
        focusables[focusables.length - 1].focus();
      } else if (!e.shiftKey && idx === focusables.length - 1) {
        e.preventDefault();
        focusables[0].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className="site-header fixed inset-x-0 top-0 z-50"
        data-scrolled={scrolled && !open}
        data-hidden={hidden && !open}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name}, home`} className="relative z-10 block shrink-0">
            <Image
              src="/img/logo.png"
              alt={site.name}
              width={1942}
              height={870}
              priority
              sizes="96px"
              className={`h-9 w-auto transition-[filter] duration-500 md:h-10 ${open ? "invert" : ""}`}
            />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className={`nav-link flex items-center gap-8 transition-opacity duration-300 ${open ? "pointer-events-none opacity-0" : ""}`}>
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-u py-1"
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className={`btn-ink gap-2 px-4 py-2.5 text-sm sm:gap-3 sm:px-6 sm:py-3 sm:text-[0.95rem] ${open ? "on-dark" : ""}`}
              tabIndex={open ? -1 : undefined}
            >
              <span className="sm:hidden">Let&rsquo;s talk</span>
              <span className="hidden sm:inline">Start a project</span>
              <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
            <button
              ref={btnRef}
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-controls="site-menu"
              className={`menu-btn label flex items-center gap-3 rounded-full border px-4 py-3 transition-colors duration-300 ${
                open ? "border-paper/30 text-paper hover:border-paper" : "border-ink/20 hover:border-ink"
              }`}
            >
              <span className="hidden xs:inline">{open ? "Close" : "Menu"}</span>
              <span className="sr-only xs:hidden">{open ? "Close menu" : "Open menu"}</span>
              <span className="menu-dots" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={overlayRef}
        id="site-menu"
        className="menu-overlay grain fixed inset-0 z-40 overflow-y-auto bg-ink text-paper"
        data-open={open}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="shell flex min-h-full flex-col pt-[calc(var(--header-h)+2rem)] pb-8">
          <div className="grid flex-1 gap-12 lg:grid-cols-12">
            <nav aria-label="Menu" className="lg:col-span-8">
              <ul className="flex flex-col">
                {nav.map((item, i) => {
                  const ink = inks[inkOrder[i % inkOrder.length]];
                  return (
                    <li key={item.href} className="menu-item border-b border-paper/10" style={{ ["--i" as string]: i } as React.CSSProperties}>
                      <Link
                        href={item.href}
                        className="menu-link py-2 md:py-3"
                        style={{ ["--ink" as string]: ink.hex } as React.CSSProperties}
                        aria-current={pathname === item.href ? "page" : undefined}
                        tabIndex={open ? undefined : -1}
                      >
                        <span className="menu-num label w-10 shrink-0 text-paper/65">0{i + 1}</span>
                        <span className="menu-word font-display text-[clamp(3rem,9.5vw,8.5rem)]">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <aside className="flex flex-col justify-end gap-10 lg:col-span-4 lg:pb-4">
              <div className="menu-item" style={{ ["--i" as string]: 5 } as React.CSSProperties}>
                <div>
                  <p className="label mb-3 text-paper/65">New project?</p>
                  <a href={`mailto:${site.email}`} className="link-u text-2xl tracking-tight md:text-3xl" tabIndex={open ? undefined : -1}>
                    {site.email}
                  </a>
                </div>
              </div>
              <div className="menu-item" style={{ ["--i" as string]: 6 } as React.CSSProperties}>
                <div>
                  <p className="label mb-3 text-paper/65">Studio</p>
                  <p className="text-lg text-paper/80">
                    {site.address.locality}, {site.address.region}
                    <br />
                    {site.address.country}
                  </p>
                </div>
              </div>
              {socialLinks.length > 0 && (
                <div className="menu-item" style={{ ["--i" as string]: 7 } as React.CSSProperties}>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2">
                    {socialLinks.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-u label" tabIndex={open ? undefined : -1}>
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          <div className="mt-12 grid grid-cols-4 gap-2" aria-hidden="true">
            {inkOrder.map((k, i) => (
              <div key={k} className="menu-item" style={{ ["--i" as string]: 8 + i } as React.CSSProperties}>
                <div className="flex h-14 items-end justify-between rounded-sm p-2 md:h-20" style={{ background: inks[k].hex, color: inks[k].on }}>
                  <span className="label">{inks[k].code}</span>
                  <span className="label hidden sm:inline">{inks[k].label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
