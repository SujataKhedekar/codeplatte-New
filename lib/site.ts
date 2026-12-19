/**
 * Single source of truth for Code Palette business information.
 *
 * Everything here is taken from the existing live site (codepalette.co.in),
 * its structured data, or the service list supplied by the business owner.
 * Do not add clients, results, stats or testimonials that are not verified.
 */

export const site = {
  name: "Code Palette",
  legalName: "Code Palette",
  // Canonical production origin (www). The apex redirects here at the Vercel
  // domain level; the app itself issues no host redirects, by design.
  url: "https://www.codepalette.co.in",
  tagline: "360° Creative Digital Marketing Agency",
  description:
    "Code Palette is a creative digital agency in Mumbai. We design and build brands, websites and apps, and grow them with SEO and performance marketing.",
  foundingDate: "2020",
  email: "info@codepalette.co.in",
  // No public phone number is listed on the current site.
  phone: null as string | null,
  address: {
    locality: "Mumbai",
    region: "Maharashtra",
    postalCode: "400001",
    country: "India",
    countryCode: "IN",
    mapUrl: "https://goo.gl/maps/nWXKpGaDPuyH6gxRA",
  },
  /**
   * TODO(content): add the real profile URLs. The previous site linked
   * generic placeholders (e.g. "LinkedIn" → github.com), so they are left
   * empty here and are not rendered until filled in.
   */
  social: [
    { label: "Instagram", href: "" },
    { label: "LinkedIn", href: "" },
    { label: "Behance", href: "" },
    { label: "Facebook", href: "" },
  ],
  showreel: "https://player.vimeo.com/video/65036292",
} as const;

export const socialLinks = site.social.filter((s) => s.href.length > 0);

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/works" },
  { label: "Contact", href: "/contact" },
] as const;

/* ------------------------------------------------------------------ */
/* The palette: four inks, one per discipline.                         */
/* ------------------------------------------------------------------ */

export type InkName = "signal" | "iris" | "volt" | "cobalt";

export const inks: Record<
  InkName,
  { code: string; label: string; hex: string; on: string }
> = {
  signal: { code: "CP—01", label: "Signal", hex: "#ff4f1f", on: "#0e0d0c" },
  iris: { code: "CP—02", label: "Iris", hex: "#9b8af0", on: "#0e0d0c" },
  volt: { code: "CP—03", label: "Volt", hex: "#d6ec4c", on: "#0e0d0c" },
  cobalt: { code: "CP—04", label: "Cobalt", hex: "#2f56ff", on: "#f3efe7" },
};

export const inkOrder: InkName[] = ["signal", "iris", "volt", "cobalt"];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  name: string;
  ink: InkName;
  short: string;
  intro: string;
  image: { src: string; alt: string };
  items: { name: string; line: string }[];
};

export const services: Service[] = [
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    ink: "signal",
    short: "Get found. Get chosen.",
    intro:
      "Search, answer engines, paid media and social, run against one strategy and measured honestly, so every rupee and every post is pulling in the same direction.",
    image: { src: "/img/home/social.webp", alt: "3D render of a phone with a megaphone and social reactions" },
    items: [
      { name: "SEO", line: "Technical, on-page and content SEO that compounds over time." },
      { name: "AEO / GEO", line: "Visibility in AI answers and generative search, not just blue links." },
      { name: "Performance Marketing", line: "Paid search and social built around cost per result." },
      { name: "Social Media Marketing", line: "Always-on social that builds an audience, not just a feed." },
      { name: "Content Marketing", line: "Useful content that earns attention, links and trust." },
      { name: "Digital Strategy", line: "Channels, priorities and KPIs agreed before anything is spent." },
    ],
  },
  {
    slug: "creative-branding",
    name: "Creative & Branding",
    ink: "iris",
    short: "Recognised in a second.",
    intro:
      "Identities, campaigns and interfaces with a point of view, designed to be recognised in a second and remembered for a lot longer.",
    image: { src: "/img/home/Brand.webp", alt: "3D render of a faceted wooden polyhedron" },
    items: [
      { name: "Brand Identity", line: "Positioning, voice and a visual system that scales." },
      { name: "Logo Design", line: "Marks that work at favicon size and billboard size." },
      { name: "Graphic Design", line: "Print, packaging and everyday brand collateral." },
      { name: "UI/UX Design", line: "Research-led interfaces for websites, apps and products." },
      { name: "Motion Graphics", line: "Logo animation, explainers and motion systems." },
      { name: "Video Editing", line: "Edits, cut-downs and finishing for every format." },
      { name: "Creative Campaigns", line: "Big ideas executed consistently across channels." },
    ],
  },
  {
    slug: "web-technology",
    name: "Web & Technology",
    ink: "volt",
    short: "Built properly.",
    intro:
      "Fast, accessible, search-ready websites and applications, from WordPress and Shopify to custom Next.js and React builds, looked after long after launch.",
    image: { src: "/img/home/development.webp", alt: "3D render of chrome cubes linked together" },
    items: [
      { name: "Website Development", line: "Marketing sites engineered for speed and conversion." },
      { name: "WordPress", line: "Custom themes and editor experiences your team will enjoy." },
      { name: "Shopify", line: "Storefronts, themes and apps for D2C brands." },
      { name: "Next.js", line: "Modern, high-performance sites and platforms." },
      { name: "React", line: "Interactive front ends and component libraries." },
      { name: "Custom Web Applications", line: "Dashboards, portals and tools built around your workflow." },
      { name: "Landing Pages", line: "Campaign pages designed and tested to convert." },
      { name: "Website Maintenance", line: "Updates, security, monitoring and improvements." },
    ],
  },
  {
    slug: "content-production",
    name: "Content & Production",
    ink: "cobalt",
    short: "Made for the feed.",
    intro:
      "A steady supply of creative for every channel. Photography, video, reels and campaign assets planned, produced and shaped to perform where they will be seen.",
    image: { src: "/img/home/Digitalart.webp", alt: "3D render of an iridescent glass knot" },
    items: [
      { name: "Social Media Creatives", line: "Platform-native posts, carousels and stories." },
      { name: "Photography", line: "Product, brand and campaign photography." },
      { name: "Video Production", line: "From concept and script to shoot and final cut." },
      { name: "Reels", line: "Short-form video built for the first three seconds." },
      { name: "Campaign Creatives", line: "Key visuals and adaptations for launches and campaigns." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Clients — genuine logos from the existing site.                     */
/* Names are matched to the artwork in each file.                      */
/* ------------------------------------------------------------------ */

/**
 * `w`/`h`: the image's real pixel size, used to cap how far a small logo is
 * enlarged (so it never renders blurry). `tone: "light"` marks white/very
 * light artwork that needs a dark ground to be seen; `tone: "faint"` marks pale
 * artwork on a transparent ground that needs darkening to read.
 */
export type Client = {
  name: string;
  logo: string;
  w: number;
  h: number;
  tone?: "light" | "faint";
  /** false = brand name not yet confirmed: shown as a logo only, never as text. */
  named?: boolean;
};

const c = (name: string, file: string, w: number, h: number, tone?: Client["tone"]): Client => ({
  name,
  logo: `/img/logo/clients/${file}.png`,
  w,
  h,
  tone,
});

export const clients: Client[] = [
  { name: "Dastoor Glass Toughening", logo: "/img/logo/1.png", w: 200, h: 100 },
  { name: "Arabian Petroleum Ltd.", logo: "/img/logo/14.png", w: 200, h: 100 },
  { name: "Knotting Bells", logo: "/img/logo/15.png", w: 200, h: 100 },
  { name: "Vijmax Films", logo: "/img/logo/16.png", w: 200, h: 100 },
  { name: "FemiSafe", logo: "/img/logo/17.png", w: 200, h: 100 },
  { name: "Pynk", logo: "/img/logo/18.png", w: 200, h: 100 },
  { name: "Quality Group", logo: "/img/logo/19.png", w: 200, h: 100 },
  { name: "Skya Transdermic", logo: "/img/logo/20.png", w: 200, h: 100 },
  { name: "Better Eat", logo: "/img/logo/3.png", w: 200, h: 100 },
  { name: "Bohomira", logo: "/img/logo/4.png", w: 200, h: 100 },
  { name: "Dosti Westcounty", logo: "/img/logo/5.png", w: 200, h: 100 },
  { name: "Glopetra", logo: "/img/logo/6.png", w: 200, h: 100 },
  { name: "Glamacious", logo: "/img/logo/7.png", w: 200, h: 100 },
  // Added Dec 2026 (supplied by Code Palette).
  // TODO(content): confirm the brand names for "7A" and "Est. 1965" (no readable name in the artwork).
  { ...c("7A", "7a", 88, 84), named: false },
  c("AceLabs", "acelabs", 97, 28),
  c("Asmeeta Texpa", "asmeeta-texpa", 100, 57),
  c("Central Star", "central-star", 101, 34, "light"),
  c("Biluma", "biluma", 102, 24),
  c("Bharat Vedica", "bharat-vedica", 98, 35),
  { ...c("Est. 1965", "monogram-1965", 68, 85), named: false },
  c("Auto Hangar", "auto-hangar", 100, 15, "faint"),
  c("AMG", "amg", 104, 11),
  c("Benzac", "benzac", 98, 21),
  c("Creative Eye", "creative-eye", 101, 33, "light"),
  c("Huntsman", "huntsman", 100, 17),
  c("Fine Color Jewels", "fine-color-jewels", 100, 43),
  c("Karishma", "karishma", 102, 35),
  c("Just In Time", "just-in-time", 102, 20),
  c("Khelo Fantasy Live", "khelo-fantasy-live", 98, 40),
  c("Earthy Staples", "earthy-staples", 48, 71),
  c("GreatWhite Electricals", "greatwhite", 92, 18),
  c("Connplex Cinemas", "connplex", 70, 71),
  c("Kolkata Rolls", "kolkata-rolls", 103, 50),
  c("Prime Nuts", "prime-nuts", 72, 53),
  c("Versatile Realtors", "versatile-realtors", 100, 45),
  c("VIP", "vip", 96, 73, "light"),
  c("Porta Finestra", "porta-finestra", 102, 25, "faint"),
  c("Viopatch", "viopatch", 104, 23, "light"),
  c("Olivia", "olivia", 94, 42),
];

export const sectors = ["D2C", "Manufacturing", "Real estate", "Healthcare", "Film"];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const process = [
  {
    n: "01",
    title: "Discover",
    ink: "signal" as InkName,
    body: "We listen before we pitch: your goals, your audience, your competitors and the numbers you already have.",
    outputs: ["Workshop", "Audit", "Research"],
  },
  {
    n: "02",
    title: "Strategise",
    ink: "iris" as InkName,
    body: "A plan with a point of view: positioning, channels, priorities and what success will be measured against.",
    outputs: ["Positioning", "Roadmap", "KPIs"],
  },
  {
    n: "03",
    title: "Create",
    ink: "volt" as InkName,
    body: "Identity, content and interface design developed with you in short, visible rounds. No big reveals, no surprises.",
    outputs: ["Brand system", "UI design", "Campaign creative"],
  },
  {
    n: "04",
    title: "Develop",
    ink: "cobalt" as InkName,
    body: "Engineering that respects the design: fast, accessible, search-ready builds on the platform that suits you.",
    outputs: ["Website / app", "CMS", "QA"],
  },
  {
    n: "05",
    title: "Grow",
    ink: "signal" as InkName,
    body: "Launch is the start line. We run, measure and refine the site, content and campaigns that move the business.",
    outputs: ["SEO", "Performance", "Reporting"],
  },
];

/* ------------------------------------------------------------------ */
/* Why Code Palette                                                    */
/* ------------------------------------------------------------------ */

export const principles = [
  {
    title: "Ideas first.",
    tag: "Creative thinking",
    body: "Every brief gets a concept, not a template. We would rather show you something unexpected than something safe.",
  },
  {
    title: "Built properly.",
    tag: "Technical execution",
    body: "Pixel-accurate design carried into clean, fast, maintainable code, by the same studio that designed it.",
  },
  {
    title: "Strategy in the room.",
    tag: "Strategic marketing",
    body: "Creative decisions are tied to business goals and audience insight, so the work earns attention and results.",
  },
  {
    title: "Made for people.",
    tag: "User-focused",
    body: "Clear journeys, accessible interfaces and mobile-first thinking, because real people have to use it.",
  },
  {
    title: "One team, end to end.",
    tag: "Integrated",
    body: "Brand, web, content and marketing under one roof. Fewer handoffs, one consistent voice.",
  },
  {
    title: "In it for the long run.",
    tag: "Growth partnership",
    body: "We stay after launch to maintain, measure and improve, because growth compounds.",
  },
];

/* ------------------------------------------------------------------ */
/* About page content (from the existing site)                         */
/* ------------------------------------------------------------------ */

export const values = ["Innovation", "Excellence", "Creativity", "Experience", "Competence", "Passion"];

export const approach = [
  {
    title: "Perfection",
    image: "/img/about/appr-01.webp",
    body: "From pixel-perfect designs to flawless code, every aspect of our projects is crafted with care to ensure the highest standards of quality.",
  },
  {
    title: "Innovative",
    image: "/img/about/appr-02.webp",
    body: "We stay ahead of design trends, offering modern and visually impactful solutions that set your brand apart.",
  },
  {
    title: "Expertise",
    image: "/img/about/appr-03.webp",
    body: "We are passionate about integrating the latest technologies and trends, including interactive animations and mobile-first strategies.",
  },
  {
    title: "Full-cycle services",
    image: "/img/about/appr-04.webp",
    body: "From web design to development, branding, SEO and UI/UX, we provide a full range of services that cover all your digital needs.",
  },
  {
    title: "Client success",
    image: "/img/about/appr-05.webp",
    body: "We measure our work by what it does for the businesses we work with: engagement, conversion and growth.",
  },
];
