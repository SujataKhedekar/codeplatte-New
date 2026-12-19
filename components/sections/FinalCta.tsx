import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Magnetic } from "@/components/motion/Magnetic";
import { Rise } from "@/components/ui/Rise";

export function FinalCta({
  lines = [
    "Your next",
    "big idea",
    <>
      deserves a <span className="font-accent">bigger</span>
    </>,
    "stage.",
  ],
}: {
  lines?: React.ReactNode[];
}) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-signal py-24 text-ink md:py-36">
      <Image
        src="/img/home/obj-cta-01.webp"
        alt=""
        aria-hidden="true"
        width={300}
        height={300}
        className="hero-float pointer-events-none absolute right-[4vw] top-[8%] -z-10 hidden w-[18vw] max-w-[260px] opacity-90 mix-blend-multiply md:block"
      />
      <div className="shell grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-9">
          <p className="label mb-8">CP—06 / Start a project</p>
          <Rise id="cta-title" className="font-display text-giant" lines={lines} />
        </div>
        <div className="flex flex-col items-start gap-8 lg:col-span-3 lg:items-end">
          <Magnetic strength={0.3}>
            <Link
              href="/contact"
              className="group relative grid size-40 place-items-center rounded-full bg-ink text-center text-paper transition-colors duration-500 hover:bg-paper hover:text-ink md:size-48"
              data-cursor="Go"
              data-cursor-ink="var(--color-volt)"
            >
              <span className="flex flex-col items-center gap-2 font-medium">
                <ArrowUpRight className="size-7 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                Start a project
              </span>
            </Link>
          </Magnetic>
          <a href={`mailto:${site.email}`} className="link-u text-lg">
            or write to {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
