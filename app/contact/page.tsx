import { site } from "@/lib/site";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { Rise } from "@/components/ui/Rise";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "./ContactForm";

const description =
  "Let's talk about your project. Get in touch with Code Palette in Mumbai for branding, web design, development, SEO and performance marketing.";

export const metadata = pageMetadata({ title: "Contact Us", description, path: "/contact" });

const steps = [
  ["Tell us about it", "Share as much or as little as you have: a goal, a problem, a half-formed idea."],
  ["We get in touch", "We come back to you to understand the brief, the timing and what success looks like."],
  ["You get a plan", "A clear proposal with scope, approach and next steps. No jargon, no obligation."],
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: "/contact",
          name: "Contact Us",
          description,
          crumbs: [{ name: "Contact Us", path: "/contact" }],
          extra: [{ "@type": "ContactPage", "@id": `${site.url}/contact#contactpage`, url: `${site.url}/contact`, about: { "@id": `${site.url}/#organization` } }],
        })}
      />
      <section className="pt-[calc(var(--header-h)+3rem)] pb-24 md:pt-[calc(var(--header-h)+5rem)] md:pb-36">
        <div className="shell">
          <SectionLabel index="CP—C1" className="mb-8 md:mb-12">
            Contact
          </SectionLabel>
          <Rise
            as="h1"
            onView={false}
            className="font-display text-giant"
            lines={[
              "Let's talk",
              <>
                about your <span className="font-accent text-signal">project.</span>
              </>,
            ]}
          />

          <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal style={{ ["--d" as string]: 400 } as React.CSSProperties}>
              <ContactForm />
            </div>

            <aside className="grid content-start gap-12 lg:col-span-4 lg:col-start-9" data-reveal style={{ ["--d" as string]: 550 } as React.CSSProperties}>
              <div>
                <p className="label mb-3 text-mute">Email</p>
                <a href={`mailto:${site.email}?subject=Message%20from%20your%20site`} className="link-u font-display-wide text-3xl">
                  {site.email}
                </a>
              </div>
              <div>
                <p className="label mb-3 text-mute">Studio</p>
                <address className="text-xl not-italic leading-snug">
                  {site.address.locality}, {site.address.region} {site.address.postalCode}
                  <br />
                  {site.address.country}
                </address>
                <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer" className="label link-u mt-2 inline-block py-2.5">
                  Open in Maps ↗
                </a>
              </div>
              <div>
                <p className="label mb-5 text-mute">What happens next</p>
                <ol className="grid gap-5">
                  {steps.map(([t, d], i) => (
                    <li key={t} className="grid grid-cols-[2.5rem_1fr] border-t border-ink/15 pt-4">
                      <span className="label text-mute">0{i + 1}</span>
                      <div>
                        <p className="font-display-wide text-xl">{t}</p>
                        <p className="mt-1 text-ink/70">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
