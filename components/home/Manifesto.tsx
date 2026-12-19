import { SectionLabel } from "@/components/ui/SectionLabel";
import { type InkName } from "@/lib/site";
import { Pillars } from "./Pillars";
import { ScrubText, Words } from "./ScrubText";

const pillars: { k: string; title: string; body: string; ink: InkName }[] = [
  {
    k: "What we believe",
    title: "Attention is earned.",
    body: "The brands that win have a clear idea, expressed beautifully and delivered without friction.",
    ink: "signal",
  },
  {
    k: "How we work",
    title: "One team, start to finish.",
    body: "Strategists, designers, developers and marketers, from the first workshop to the hundredth campaign.",
    ink: "iris",
  },
  {
    k: "Why it matters",
    title: "Fewer handoffs. Faster decisions.",
    body: "A brand that looks, sounds and performs the same everywhere it shows up.",
    ink: "cobalt",
  },
];

export function Manifesto() {
  return (
    <section aria-labelledby="intro-title" className="relative py-24 md:py-40">
      <div className="shell">
        <SectionLabel index="CP—01" className="mb-10 md:mb-16">
          Who we are
        </SectionLabel>
        <h2 id="intro-title" className="sr-only">
          About Code Palette
        </h2>

        <ScrubText className="font-display-wide text-big max-w-[18ch] md:max-w-[22ch]">
          <Words text="Code Palette is a creative digital agency where" />
          <span className="w font-accent text-signal">strategy, </span>
          <span className="w font-accent text-iris">design </span>
          <Words text="and" />
          <span className="w font-accent text-cobalt">technology </span>
          <Words text="share one table. We mix the brand, build the product and grow the audience, so nothing gets lost in the handoff." />
        </ScrubText>

        <Pillars pillars={pillars} />
      </div>
    </section>
  );
}
