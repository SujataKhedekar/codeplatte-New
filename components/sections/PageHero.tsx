import type { ReactNode } from "react";
import type { InkName } from "@/lib/site";
import { Rise } from "@/components/ui/Rise";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Shared editorial opener for inner pages. */
export function PageHero({
  index,
  label,
  ink = "signal",
  lines,
  intro,
  aside,
}: {
  index: string;
  label: string;
  ink?: InkName;
  lines: ReactNode[];
  intro?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-[calc(var(--header-h)+3rem)] pb-16 md:pt-[calc(var(--header-h)+5rem)] md:pb-24">
      <div className="shell">
        <SectionLabel index={index} ink={ink} className="mb-8 md:mb-12">
          {label}
        </SectionLabel>
        <Rise as="h1" onView={false} className="font-display text-giant" lines={lines} />
        {(intro || aside) && (
          <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12">
            {intro && (
              <div className="text-lead md:col-span-6 md:col-start-6 lg:col-span-5 lg:col-start-7" data-reveal style={{ ["--d" as string]: 500 } as React.CSSProperties}>
                {intro}
              </div>
            )}
            {aside && <div className="md:col-span-4 md:row-start-1">{aside}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
