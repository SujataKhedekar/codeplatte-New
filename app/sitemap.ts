import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Mirrors the previous sitemap. Legal pages are noindex and stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/works", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about-us", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  ];
  return routes.map((r) => ({ url: `${site.url}${r.path}`, changeFrequency: r.changeFrequency, priority: r.priority }));
}
