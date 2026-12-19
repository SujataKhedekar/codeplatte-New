import type { ReactNode } from "react";
import { Rise } from "@/components/ui/Rise";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pt-[calc(var(--header-h)+3rem)] pb-24 md:pt-[calc(var(--header-h)+5rem)] md:pb-36">
      <div className="shell">
        <SectionLabel index="CP—L" ink="cobalt" className="mb-8">
          Legal
        </SectionLabel>
        <Rise as="h1" onView={false} className="font-display text-huge max-w-5xl" lines={[title]} />
        <div className="mt-14 grid md:grid-cols-12">
          <div className="prose-cp md:col-span-8 md:col-start-5">
            {children}
            <div className="mt-10">
              <Button href="/contact">Contact Us</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
