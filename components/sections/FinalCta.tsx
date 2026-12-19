import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { inks, services, site } from "@/lib/site";
import { Magnetic } from "@/components/motion/Magnetic";
import { Rise } from "@/components/ui/Rise";

/** What a visitor might come to us for, phrased the way they would say it. */
const routes: Record<string, string> = {
  "digital-marketing": "More growth",
  "creative-branding": "A new brand",
  "web-technology": "A website or app",
  "content-production": "Content that performs",
};

export function FinalCta({
  lines = [
    "Your next",
    "big idea",
    <>
      deserves a <span className="font-accent">bigger</span>
    </>,
    "stage.",
  ],
}: {
  lines?: React.ReactNode[];
}) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-signal py-24 text-ink md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-9">
          <p className="label mb-8">Start a project</p>
          <Rise id="cta-title" className="font-display text-giant" lines={lines} />
        </div>
        <div className="flex flex-col items-start gap-6 lg:col-span-3 lg:items-end">
          <Magnetic strength={0.3}>
            <Link
              href="/contact"
              className="cta-orb group relative grid size-40 place-items-center rounded-full bg-ink text-center text-paper transition-[background-color,color,scale] duration-500 hover:bg-paper hover:text-ink active:scale-95 md:size-48"
              data-cursor="Go"
              data-cursor-ink="var(--color-volt)"
            >
              <span className="flex flex-col items-center gap-2 font-medium">
                <ArrowUpRight className="size-7 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                Start a project
              </span>
            </Link>
          </Magnetic>
          <a href={`mailto:${site.email}`} className="link-u py-1 text-lg">
            or write to {site.email}
          </a>
        </div>
      </div>

      {/* Quick starts: each opens the brief with that interest pre-selected */}
      <div className="shell mt-16 md:mt-24">
        <p className="label mb-4">Or start with what you need</p>
        <ul className="grid border-t border-ink/25 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.slug} className={`border-b border-ink/25 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "sm:border-l" : ""}`}>
              <Link
                href={`/contact?interest=${encodeURIComponent(s.name)}`}
                className="group flex items-center justify-between gap-4 py-5 transition-colors duration-300 hover:bg-ink hover:text-paper active:bg-ink active:text-paper sm:px-4 lg:py-7"
              >
                <span className="flex items-center gap-3">
                  <span
                    className="size-3 shrink-0 rounded-full ring-1 ring-ink/40"
                    style={{ background: s.ink === "signal" ? "var(--color-ink)" : inks[s.ink].hex }}
                    aria-hidden="true"
                  />
                  <span className="font-display-wide text-xl md:text-2xl">{routes[s.slug] ?? s.name}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
