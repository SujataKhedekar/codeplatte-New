import Link from "next/link";
import { inks, inkOrder, nav, services, site, socialLinks } from "@/lib/site";
import { NewsletterForm } from "./NewsletterForm";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="grain relative overflow-hidden bg-ink text-paper">
      <div className="shell pt-20 pb-8 md:pt-28">
        <div className="grid gap-14 xl:grid-cols-12">
          <div className="xl:col-span-5">
            <p className="font-display-wide text-[clamp(2.25rem,4vw,3.5rem)]">
              Let&rsquo;s make something{" "}
              <span className="font-accent text-volt">worth noticing.</span>
            </p>
            <a href={`mailto:${site.email}?subject=Message%20from%20your%20site`} className="link-u mt-6 inline-block text-xl text-paper/80 md:text-2xl">
              {site.email}
            </a>
            <div className="mt-12 max-w-md">
              <NewsletterForm />
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 xl:col-span-6 xl:col-start-7">
            <div>
              <p className="label mb-5 text-paper/50">Studio</p>
              <ul className="space-y-0.5 md:space-y-1.5">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-u inline-block py-1.5 text-paper/85 hover:text-paper md:py-0.5">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label mb-5 text-paper/50">Services</p>
              <ul className="space-y-0.5 md:space-y-1.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services#${s.slug}`} className="link-u inline-block py-1.5 text-paper/85 hover:text-paper md:py-0.5">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="label mb-5 text-paper/50">Contact</p>
              <address className="not-italic text-paper/85">
                <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer" className="link-u inline-block py-1.5 md:py-0.5">
                  {site.address.locality}, {site.address.region} {site.address.postalCode}
                </a>
                <br />
                {site.address.country}
              </address>
              {socialLinks.length > 0 && (
                <ul className="mt-6 space-y-0.5 md:space-y-1.5">
                  {socialLinks.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-u inline-block py-1.5 text-paper/85 md:py-0.5">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </nav>
        </div>

        {/* Signature: the palette + giant wordmark */}
        <div className="mt-20 md:mt-28" aria-hidden="true">
          <div className="mb-3 flex h-2 gap-1 md:h-3">
            {inkOrder.map((k) => (
              <span key={k} className="flex-1 rounded-full" style={{ background: inks[k].hex }} />
            ))}
          </div>
          <p className="font-display select-none whitespace-nowrap text-center text-[22vw] md:text-[min(22.8vw,28rem)] leading-[0.8] text-paper">
            Code Palette
          </p>
        </div>

        <div className="label mt-8 flex flex-col gap-4 border-t border-paper/15 pt-6 text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {site.name} {year}. Est. {site.foundingDate}, {site.address.locality}.
          </p>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <Link href="/privacy-policy" className="link-u inline-block py-2 hover:text-paper">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="link-u inline-block py-2 hover:text-paper">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
