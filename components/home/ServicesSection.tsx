import { SectionLabel } from "@/components/ui/SectionLabel";
import { Rise } from "@/components/ui/Rise";
import { ServicesPalette } from "./ServicesPalette";

export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="grain relative bg-ink pt-24 text-paper md:pt-36">
      <div className="shell mb-14 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <SectionLabel index="CP—02" ink="iris" className="mb-8 text-paper/70">
            What we do
          </SectionLabel>
          <Rise
            id="services-title"
            className="font-display text-giant"
            lines={[
              "Four inks.",
              <>
                One <span className="font-accent text-volt">palette.</span>
              </>,
            ]}
          />
        </div>
        <p className="text-lg leading-snug text-paper/70 md:col-span-4" data-reveal>
          Every brand we touch is mixed from the same four disciplines. Use one, or let us blend them into a single, joined-up programme.
        </p>
      </div>
      <ServicesPalette />
      <div className="h-24 md:h-36" />
    </section>
  );
}
