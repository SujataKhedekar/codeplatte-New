import type { Metadata } from "next";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Privacy Policy", description: "How Code Palette handles the information you share with us.", path: "/privacy-policy" }),
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      {/* TODO(content): replace with the final privacy policy. */}
      <p className="label mb-6 inline-block rounded-full bg-volt px-3 py-1.5">Placeholder — full policy in preparation</p>
      <p>This page is a placeholder. The full privacy policy is still being prepared.</p>
      <p>
        The site collects personal information through the contact form and the newsletter signup — name, company, email address, phone number and whatever you write in your message. That information is emailed to us and used only to reply to your enquiry. We do not sell it.
      </p>
      <p>
        Questions in the meantime? Email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
