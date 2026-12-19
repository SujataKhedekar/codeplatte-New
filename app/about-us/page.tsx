import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { inks, inkOrder, services, site, values } from "@/lib/site";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrubText, Words } from "@/components/home/ScrubText";
import { ProcessTrack } from "@/components/sections/ProcessTrack";
import { FinalCta } from "@/components/sections/FinalCta";
import { Principles } from "@/components/sections/Principles";

const description =
  "Code Palette is a creative digital agency in Mumbai specialising in innovative design and cutting-edge development. Meet the studio, our approach and our values.";

export const metadata = pageMetadata({ title: "About Us", description, path: "/about-us" });

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/about-us", name: "About Us", description, crumbs: [{ name: "About Us", path: "/about-us" }] })} />
      <PageHero
        label="The studio"
        lines={[
          "A studio for",
          "brands that",
          <span key="c" className="text-signal-deep">refuse to blend in.</span>,
        ]}
        intro={
          <p>
            We are a creative digital agency specialising in innovative design and cutting-edge development. We help businesses stand out and thrive in the modern landscape.
          </p>
        }
        aside={
          <dl className="label grid grid-cols-2 gap-6 text-mute" data-reveal>
            <div>
              <dt>Founded</dt>
              <dd className="mt-1 text-base normal-case tracking-normal text-ink">{site.foundingDate}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd className="mt-1 text-base normal-case tracking-normal text-ink">{site.address.locality}, India</dd>
            </div>
          </dl>
        }
      />

      {/* Story */}
      <section aria-labelledby="story-title" className="grain bg-ink py-24 text-paper md:py-40">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-3">
            <SectionLabel ink="iris" className="text-paper/70">
              Approach &amp; philosophy
            </SectionLabel>
            <h2 id="story-title" className="sr-only">
              Our philosophy
            </h2>
          </div>
          <div className="lg:col-span-9">
            <ScrubText className="font-display-wide text-big">
              <Words text="We believe the best digital work happens when the people who" />
              <span className="w font-accent text-signal">plan </span>
              <Words text="it," />
              <span className="w font-accent text-iris">design </span>
              <Words text="it," />
              <span className="w font-accent text-volt">build </span>
              <Words text="it and" />
              <span className="w font-accent text-[#8aa0ff]">grow </span>
              <Words text="it work as one team." />
            </ScrubText>
            <div className="mt-16 grid gap-10 text-lg leading-snug text-paper/75 sm:grid-cols-3">
              {[
                ["Design", "Visually compelling, user-first design across websites, apps, brand and print."],
                ["Development", "High-performance, scalable builds using modern technologies."],
                ["Mastership", "Craft in the details: pixel-perfect, tested, and looked after after launch."],
              ].map(([k, v], i) => (
                <div key={k} data-reveal style={{ ["--d" as string]: i * 120 } as React.CSSProperties}>
                  <p className="label mb-3 text-paper/65">0{i + 1}</p>
                  <h3 className="font-display-wide mb-2 text-2xl text-paper">{k}</h3>
                  <p>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="py-24 md:py-36">
        <div className="shell">
          <SectionLabel ink="volt" className="mb-10">
            What drives us
          </SectionLabel>
          <h2 id="values-title" className="sr-only">
            Our values
          </h2>
          <ul className="flex flex-wrap items-baseline gap-x-[0.28em] gap-y-[0.06em] font-display text-huge">
            {values.map((v, i) => {
              const ink = inks[inkOrder[i % 4]];
              return (
                <li
                  key={v}
                  data-focus
                  className="group flex items-baseline gap-[0.28em]"
                  data-reveal
                  style={{ ["--d" as string]: i * 70, ["--ink" as string]: ink.hex, ["--on" as string]: ink.on } as React.CSSProperties}
                >
                  <span className="relative isolate inline-block transition-colors duration-500 group-hover:text-[var(--on)] group-[.is-focus]:text-[var(--on)]">
                    {/* Ink highlight sweeps in behind the word */}
                    <span
                      aria-hidden="true"
                      className="absolute -inset-x-[0.08em] top-[0.06em] bottom-[0.02em] -z-10 origin-right scale-x-0 bg-[var(--ink)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:origin-left group-[.is-focus]:origin-left group-hover:scale-x-100 group-[.is-focus]:scale-x-100"
                    />
                    {v}
                  </span>
                  {i < values.length - 1 && (
                    <span aria-hidden="true" className="inline-block size-[0.22em] -translate-y-[0.1em] rounded-full" style={{ background: ink.hex }} />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Principles (replaces the generic "standards" list) */}
      <Principles />

      {/* Disciplines */}
      <section aria-labelledby="disciplines-title" className="pb-24 md:pb-36">
        <div className="shell">
          <h2 id="disciplines-title" className="label mb-6 text-mute">
            What we do
          </h2>
          <ul className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  data-focus
                  className="group flex h-full min-h-56 flex-col justify-between bg-paper p-5 transition-colors duration-500 hover:bg-[var(--ink)] hover:text-[var(--on)] [&.is-focus]:bg-[var(--ink)] [&.is-focus]:text-[var(--on)]"
                  style={{ ["--ink" as string]: inks[s.ink].hex, ["--on" as string]: inks[s.ink].on } as React.CSSProperties}
                >
                  <span className="label flex items-center justify-between">
                    {String(services.indexOf(s) + 1).padStart(2, "0")}
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45 group-[.is-focus]:rotate-45" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="font-display block text-4xl">{s.name}</span>
                    <span className="mt-2 block opacity-75">{s.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessTrack />
      <FinalCta />
    </>
  );
}
