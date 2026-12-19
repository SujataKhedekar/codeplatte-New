import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { inks, inkOrder } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="flex min-h-[90svh] flex-col justify-center pt-[var(--header-h)]">
      <div className="shell">
        <p className="label mb-8">Error 404 — swatch not found</p>
        <h1 className="font-display text-mega">
          Off the <span className="font-accent text-signal-deep">palette.</span>
        </h1>
        <p className="text-lead mt-8 max-w-xl">The page you are looking for has moved or never existed. Let&rsquo;s get you back to something colourful.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" className="[--btn-bg:transparent] [--btn-fg:var(--color-ink)] border border-ink/25">
            Contact us
          </Button>
        </div>
        <div className="mt-16 flex h-3 max-w-md gap-1" aria-hidden="true">
          {inkOrder.map((k) => (
            <span key={k} className="flex-1 rounded-full" style={{ background: inks[k].hex }} />
          ))}
        </div>
      </div>
    </section>
  );
}
