import Image from "next/image";
import { inks, services, site } from "@/lib/site";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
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
        label="Services"
        ink="iris"
        lines={[
          "Everything a",
          "brand needs",
          "to grow.",
        ]}
        intro={
          <p>
            Four disciplines, one team. Pick what you need today, or let us mix strategy, creativity, technology and content into a single programme that compounds.
          </p>
        }
      />

      {/* Ink index (highlights the category in view) */}
      <ServicesIndex />

      {services.map((s, idx) => {
        const ink = inks[s.ink];
        return (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="scroll-mt-14">
            <header className="relative overflow-hidden" style={{ background: ink.hex, color: ink.on }}>
              <div className="shell flex flex-col gap-4 py-10 md:flex-row md:items-end md:justify-between md:py-14">
                <div>
                  <p className="label mb-4">
                    {String(idx + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </p>
                  <h2 id={`${s.slug}-title`} className="font-display text-giant">
                    {s.name}
                  </h2>
                </div>
                <p className="font-display-wide text-[clamp(1.5rem,2.6vw,2.6rem)] md:text-right">{s.short}</p>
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
              <ol className="grid gap-x-10 border-t border-ink/15 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
                {s.items.map((it, i) => (
                  <li key={it.name} data-focus className="group grid grid-cols-[2.5rem_1fr] border-b border-ink/15 py-5 sm:block md:py-7" data-reveal="fade" style={{ ["--d" as string]: i * 50 } as React.CSSProperties}>
                    <span className="label pt-2 text-mute sm:pt-0">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-display-wide text-[clamp(1.5rem,2.1vw,2rem)] sm:mt-2 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-2 group-[.is-focus]:translate-x-2">
                      {it.name}
                    </h3>
                    <p className="col-start-2 mt-1.5 text-ink/70 sm:mt-2">{it.line}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })}

      <FinalCta
        lines={[
          "Not sure",
          "where to start?",
          "Ask us.",
        ]}
      />
    </>
  );
}
