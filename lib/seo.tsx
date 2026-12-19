import type { Metadata } from "next";
import { services, site, socialLinks } from "./site";

type PageMetaInput = {
  /** Title as used on the previous site, e.g. "About Us". */
  title: string;
  description: string;
  path: string;
};

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Code Palette — 360° Creative Digital Marketing Agency",
};

/** Per-page metadata. Titles, descriptions and canonicals mirror the previous site. */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    // Page-level openGraph replaces the root object, so repeat the shared fields.
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", title: fullTitle, description, url: path, images: [ogImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage] },
  };
}

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        description:
          "Code Palette is a 360° creative digital marketing agency delivering branding, web design, development, SEO and performance marketing.",
        email: site.email,
        foundingDate: site.foundingDate,
        logo: {
          "@type": "ImageObject",
          url: `${site.url}/img/logo.png`,
          contentUrl: `${site.url}/img/logo.png`,
        },
        image: `${site.url}/opengraph-image`,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.countryCode,
        },
        areaServed: { "@type": "Country", name: site.address.country },
        ...(socialLinks.length ? { sameAs: socialLinks.map((s) => s.href) } : {}),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
          availableLanguage: ["en"],
          url: `${site.url}/contact`,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.intro,
              provider: { "@id": orgId },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        description: site.tagline,
        publisher: { "@id": orgId },
        inLanguage: "en",
      },
    ],
  };
}

export function webPageJsonLd({
  path,
  name,
  description,
  crumbs = [],
  extra = [],
}: {
  path: string;
  name: string;
  description: string;
  crumbs?: { name: string; path: string }[];
  extra?: object[];
}) {
  const url = path === "/" ? `${site.url}/` : `${site.url}${path}`;
  const allCrumbs = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
        inLanguage: "en",
        primaryImageOfPage: `${site.url}/opengraph-image`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: allCrumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: c.path === "/" ? `${site.url}/` : `${site.url}${c.path}`,
        })),
      },
      ...extra,
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
