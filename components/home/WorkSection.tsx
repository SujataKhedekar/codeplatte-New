import { sectors } from "@/lib/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Rise } from "@/components/ui/Rise";
import { Button } from "@/components/ui/Button";
import { ClientSpecimens } from "@/components/sections/ClientSpecimens";

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative scroll-mt-[var(--header-h)] py-24 md:py-36">
      {/* Legacy anchor from the previous site ("Scroll for More" → #projects). */}
      <span id="projects" className="absolute -top-[var(--header-h)]" aria-hidden="true" />
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel index="CP—03" ink="volt" className="mb-8">
              Selected clients
            </SectionLabel>
            <Rise id="work-title" className="font-display text-giant" lines={["Brands we've", <>built <span className="font-accent text-signal">for.</span></>]} />
          </div>
          <div className="md:col-span-4 md:col-start-9" data-reveal>
            <p className="text-lg leading-snug">
              We design, build and market for businesses across D2C, manufacturing, real estate, healthcare and film. Most are based in Mumbai, some further afield.
            </p>
            <p className="mt-4 text-mute">Detailed case studies are being written with our clients and will appear as each one is signed off.</p>
            <div className="mt-7">
              <Button href="/works">View all work</Button>
            </div>
          </div>
        </div>

        <ul className="my-12 flex flex-wrap gap-x-3 gap-y-2 md:my-16" aria-label="Sectors">
          {sectors.map((s, i) => (
            <li key={s} data-reveal style={{ ["--d" as string]: i * 80 } as React.CSSProperties} className="font-display-wide rounded-full border border-ink/20 px-4 py-2 text-xl md:px-6 md:text-3xl">
              {s}
            </li>
          ))}
        </ul>

        <ClientSpecimens />
      </div>
    </section>
  );
}
