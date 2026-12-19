import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { approach, inks, inkOrder, services, site, values } from "@/lib/site";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Rise } from "@/components/ui/Rise";
import { ScrubText, Words } from "@/components/home/ScrubText";
import { ProcessTrack } from "@/components/sections/ProcessTrack";
import { FinalCta } from "@/components/sections/FinalCta";

const description =
  "Code Palette is a creative digital agency in Mumbai specialising in innovative design and cutting-edge development. Meet the studio, our approach and our values.";

export const metadata = pageMetadata({ title: "About Us", description, path: "/about-us" });

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/about-us", name: "About Us", description, crumbs: [{ name: "About Us", path: "/about-us" }] })} />
      <PageHero
        index="CP—A1"
        label="The studio"
        lines={[
          "A studio for",
          "brands that",
          <>
            <span className="font-accent text-signal">refuse</span> to blend in.
          </>,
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
            <SectionLabel index="CP—A2" ink="iris" className="text-paper/70">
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
                  <p className="label mb-3 text-paper/50">0{i + 1}</p>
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
          <SectionLabel index="CP—A3" ink="volt" className="mb-10">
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
                  className="group flex items-baseline gap-[0.28em]"
                  data-reveal
                  style={{ ["--d" as string]: i * 70, ["--ink" as string]: ink.hex, ["--on" as string]: ink.on } as React.CSSProperties}
                >
                  <span className="relative isolate inline-block transition-colors duration-500 group-hover:text-[var(--on)]">
                    {/* Ink highlight sweeps in behind the word */}
                    <span
                      aria-hidden="true"
                      className="absolute -inset-x-[0.08em] top-[0.06em] bottom-[0.02em] -z-10 origin-right scale-x-0 bg-[var(--ink)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:origin-left group-hover:scale-x-100"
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

      {/* Approach */}
      <section aria-labelledby="approach-title" className="border-t border-ink/15 py-24 md:py-36">
        <div className="shell">
          <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-12">
            <div className="md:col-span-7">
              <SectionLabel index="CP—A4" className="mb-8">
                Our standards
              </SectionLabel>
              <Rise id="approach-title" className="font-display text-huge" lines={["How we hold", <>ourselves <span className="font-accent text-signal">to account.</span></>]} />
            </div>
          </div>
          <ol>
            {approach.map((a, i) => (
              <li key={a.title} className="group grid items-center gap-6 border-t border-ink/15 py-8 md:grid-cols-12 md:py-10" data-reveal>
                <span className="label text-mute md:col-span-1">0{i + 1}</span>
                <div className="relative size-20 md:col-span-2 md:size-28">
                  <Image src={a.image} alt="" width={210} height={210} className="size-full object-contain transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-12 group-hover:scale-110" />
                </div>
                <h3 className="font-display text-[clamp(2.2rem,4.6vw,4.6rem)] md:col-span-4">{a.title}</h3>
                <p className="max-w-lg text-lg leading-snug text-ink/75 md:col-span-5">{a.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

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
                  className="group flex h-full min-h-56 flex-col justify-between bg-paper p-5 transition-colors duration-500 hover:bg-[var(--ink)] hover:text-[var(--on)]"
                  style={{ ["--ink" as string]: inks[s.ink].hex, ["--on" as string]: inks[s.ink].on } as React.CSSProperties}
                >
                  <span className="label flex items-center justify-between">
                    {inks[s.ink].code}
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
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
