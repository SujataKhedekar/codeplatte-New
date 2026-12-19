import type { InkName } from "./site";

/**
 * Verified case studies only. Each entry must be approved by the client
 * before publishing. Results must be real, sourced numbers — leave
 * `results` empty rather than estimating.
 *
 * Example shape (not published):
 * {
 *   slug: "client-name",
 *   client: "Client Name",
 *   category: "Brand Identity · Website",
 *   ink: "iris",
 *   image: { src: "/img/work/client-cover.webp", alt: "…" },
 *   challenge: "…",
 *   solution: "…",
 *   results: [{ value: "…", label: "…" }],
 *   url: "https://client.example",
 * }
 */
export type CaseStudy = {
  slug: string;
  client: string;
  category: string;
  ink: InkName;
  image: { src: string; alt: string };
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  url?: string;
};

export const caseStudies: CaseStudy[] = [];
