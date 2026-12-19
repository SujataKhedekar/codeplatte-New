import Image from "next/image";
import { inks, services, site } from "@/lib/site";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessTrack } from "@/components/sections/ProcessTrack";
import { FinalCta } from "@/components/sections/FinalCta";

const description =
  "Web design, UI/UX, web and mobile development, branding and SEO services from Code Palette — a full-cycle digital agency in Mumbai.";

export const metadata = pageMetadata({ title: "Services", description, path: "/services" });

const serviceLd = services.map((s) => ({
  "@type": "Service",
  "@id": `${site.url}/services#${s.slug}`,
  name: s.name,
  description: s.intro,
  serviceType: s.items.map((i) => i.name),
  provider: { "@id": `${site.url}/#organization` },
  areaServed: { "@type": "Country", name: "India" },
  url: `${site.url}/services#${s.slug}`,
}));

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/services", name: "Services", description, crumbs: [{ name: "Services", path: "/services" }], extra: serviceLd })} />
      <PageHero
        index="CP—S1"
        label="Services"
        ink="iris"
        lines={[
          "Everything a",
          "brand needs",
          <>
            to <span className="font-accent text-iris">grow.</span>
          </>,
        ]}
        intro={
          <p>
            Four disciplines, one team. Pick what you need today, or let us mix strategy, creativity, technology and content into a single programme that compounds.
          </p>
        }
      />

      {/* Ink index */}
      <nav aria-label="Service categories" className="sticky top-0 z-30 border-y border-ink/15 bg-paper/90 backdrop-blur-md">
        <ul className="shell label flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a href={`#${s.slug}`} className="flex items-center gap-2 rounded-full px-3 py-2 transition-colors hover:bg-ink hover:text-paper">
                <span className="chip" style={{ ["--chip" as string]: inks[s.ink].hex } as React.CSSProperties} aria-hidden="true" />
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, idx) => {
        const ink = inks[s.ink];
        return (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="scroll-mt-14">
            <header className="relative overflow-hidden" style={{ background: ink.hex, color: ink.on }}>
              <div className="shell flex flex-col gap-6 py-14 md:flex-row md:items-end md:justify-between md:py-20">
                <div>
                  <p className="label mb-6">
                    {ink.code} · {ink.label} · {String(idx + 1).padStart(2, "0")}/{String(services.length).padStart(2, "0")}
                  </p>
                  <h2 id={`${s.slug}-title`} className="font-display text-giant">
                    {s.name}
                  </h2>
                </div>
                <p className="font-accent text-[clamp(1.8rem,3.4vw,3.4rem)] leading-none md:text-right">{s.short}</p>
              </div>
            </header>

            <div className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-8 lg:sticky lg:top-24 lg:block">
                  <p className="text-lead">{s.intro}</p>
                  <div className="relative aspect-square w-28 shrink-0 sm:w-40 lg:mt-10 lg:w-2/3 lg:max-w-xs" data-reveal>
                    <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 768px) 22vw, 60vw" className="object-contain" />
                  </div>
                </div>
              </div>
              <ol className="lg:col-span-7 lg:col-start-6">
                {s.items.map((it, i) => (
                  <li key={it.name} className="group grid grid-cols-[3rem_1fr] gap-x-4 border-t border-ink/15 py-6 last:border-b md:grid-cols-[4rem_1fr_1fr] md:py-8" data-reveal="fade" style={{ ["--d" as string]: i * 50 } as React.CSSProperties}>
                    <span className="label pt-2 text-mute">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-display-wide text-[clamp(1.6rem,2.6vw,2.4rem)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-2">
                      {it.name}
                    </h3>
                    <p className="col-start-2 mt-2 text-ink/70 md:col-start-3 md:mt-1 md:text-lg">{it.line}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })}

      <ProcessTrack />
      <FinalCta
        lines={[
          "Not sure",
          "where to",
          <>
            <span className="font-accent">start?</span> Ask us.
          </>,
        ]}
      />
    </>
  );
}
