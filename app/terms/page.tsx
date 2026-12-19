import type { Metadata } from "next";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Terms & Conditions", description: "The terms that apply to using the Code Palette website.", path: "/terms" }),
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & conditions">
      {/* TODO(content): replace with the final terms and conditions. */}
      <p className="label mb-6 inline-block rounded-full bg-volt px-3 py-1.5">Placeholder — full terms in preparation</p>
      <p>This page is a placeholder. The full terms and conditions are still being prepared.</p>
      <p>
        Until then, the content and design of this site belong to Code Palette, and the terms of any individual project are set out in the agreement for that project rather than here.
      </p>
      <p>
        Questions in the meantime? Email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
