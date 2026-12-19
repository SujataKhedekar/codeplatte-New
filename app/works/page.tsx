import Image from "next/image";
import { inks, sectors } from "@/lib/site";
import { caseStudies } from "@/lib/case-studies";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WorkIndex } from "@/components/sections/WorkIndex";
import { ClientSpecimens } from "@/components/sections/ClientSpecimens";
import { FinalCta } from "@/components/sections/FinalCta";
import { Button } from "@/components/ui/Button";

const description =
  "The brands Code Palette designs, builds and markets — from D2C and manufacturing to real estate and film, across India and beyond.";

export const metadata = pageMetadata({ title: "Our Work", description, path: "/works" });

export default function WorksPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/works", name: "Our Work", description, crumbs: [{ name: "Our Work", path: "/works" }] })} />
      <PageHero
        index="CP—W1"
        label="Our work"
        ink="volt"
        lines={[
          "The brands",
          <>
            we <span className="font-accent text-signal">build</span> for.
          </>,
        ]}
        intro={
          <p>
            We design, build and market for businesses across D2C, manufacturing, real estate, healthcare and film. Most of them are based in Mumbai, some further afield.
          </p>
        }
        aside={
          <ul className="flex flex-wrap gap-2" aria-label="Sectors" data-reveal>
            {sectors.map((s) => (
              <li key={s} className="label rounded-full border border-ink/20 px-3 py-1.5">
                {s}
              </li>
            ))}
          </ul>
        }
      />

      <section aria-labelledby="index-title" className="border-t border-ink/15 py-20 md:py-28">
        <div className="shell">
          <h2 id="index-title" className="label mb-10 text-mute">
            Client index — {"hover a name"}
          </h2>
          <WorkIndex />
        </div>
      </section>

      <section aria-labelledby="cases-title" className="grain bg-ink py-24 text-paper md:py-32">
        <div className="shell">
          <SectionLabel index="CP—W2" ink="iris" className="mb-8 text-paper/70">
            Case studies
          </SectionLabel>
          {caseStudies.length === 0 ? (
            <div className="grid gap-10 md:grid-cols-12 md:items-end">
              <h2 id="cases-title" className="font-display text-huge md:col-span-7">
                Stories in <span className="font-accent text-volt">the making.</span>
              </h2>
              <div className="md:col-span-4 md:col-start-9">
                <p className="text-lg leading-snug text-paper/75">
                  Detailed case studies are being written with our clients and will appear here as each one is signed off. Want to see relevant work for your sector? Ask us and we will walk you through it.
                </p>
                <div className="mt-7">
                  <Button href="/contact" onDark>
                    Request a walkthrough
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <h2 id="cases-title" className="font-display text-huge mb-16">
                Selected <span className="font-accent text-volt">case studies.</span>
              </h2>
              <ol className="grid gap-24">
                {caseStudies.map((cs, i) => (
                  <li key={cs.slug} id={cs.slug} className={`grid gap-10 md:grid-cols-12 ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-sm md:col-span-7 [direction:ltr]" style={{ background: inks[cs.ink].hex }}>
                      <Image src={cs.image.src} alt={cs.image.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
                    </div>
                    <div className="md:col-span-5 [direction:ltr]">
                      <p className="label text-paper/60">{cs.category}</p>
                      <h3 className="font-display mt-3 text-5xl">{cs.client}</h3>
                      <dl className="mt-8 grid gap-6">
                        <div>
                          <dt className="label text-paper/50">Challenge</dt>
                          <dd className="mt-2 text-lg leading-snug">{cs.challenge}</dd>
                        </div>
                        <div>
                          <dt className="label text-paper/50">Our solution</dt>
                          <dd className="mt-2 text-lg leading-snug">{cs.solution}</dd>
                        </div>
                        {cs.results.length > 0 && (
                          <div>
                            <dt className="label text-paper/50">Results</dt>
                            <dd className="mt-3 flex flex-wrap gap-8">
                              {cs.results.map((r) => (
                                <span key={r.label}>
                                  <span className="font-display block text-5xl" style={{ color: inks[cs.ink].hex }}>
                                    {r.value}
                                  </span>
                                  <span className="label text-paper/60">{r.label}</span>
                                </span>
                              ))}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </section>

      <section aria-labelledby="clients-title" className="py-24 md:py-32">
        <div className="shell">
          <SectionLabel index="CP—W3" ink="volt" className="mb-10">
            Logo archive
          </SectionLabel>
          <h2 id="clients-title" className="sr-only">
            Selected clients
          </h2>
          <ClientSpecimens />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
