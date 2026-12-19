import { inks, inkOrder, principles } from "@/lib/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Rise } from "@/components/ui/Rise";

export function Principles() {
  return (
    <section aria-labelledby="why-title" className="py-24 md:py-40">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel index="CP—05" className="mb-8">
              Why Code Palette
            </SectionLabel>
            <Rise id="why-title" className="font-display text-huge" lines={["Six things", "we won't", <span key="c" className="font-accent text-signal">compromise on.</span>]} />
          </div>
        </div>

        <ol className="mt-16 grid gap-x-[6vw] md:mt-24 md:grid-cols-2">
          {principles.map((p, i) => {
            const ink = inks[inkOrder[i % 4]];
            return (
              <li
                key={p.title}
                className={`group relative border-t border-ink/15 py-8 md:py-12 ${i % 2 === 1 ? "md:translate-y-28" : ""}`}
                data-reveal
                style={{ ["--d" as string]: (i % 2) * 140 } as React.CSSProperties}
              >
                <span className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" style={{ background: ink.hex }} aria-hidden="true" />
                <div className="label mb-6 flex items-center justify-between text-mute">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex items-center gap-2">
                    {p.tag}
                    <span className="chip" style={{ ["--chip" as string]: ink.hex } as React.CSSProperties} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="font-display-wide text-[clamp(2rem,3.6vw,3.6rem)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3">{p.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-snug text-ink/75">{p.body}</p>
              </li>
            );
          })}
        </ol>
        <div className="hidden h-28 md:block" aria-hidden="true" />
      </div>
    </section>
  );
}
