import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Code Palette — 360° Creative Digital Marketing Agency",
    short_name: "Code Palette",
    description: "Branding, web design, development, SEO and performance marketing from Code Palette.",
    start_url: "/",
    display: "standalone",
    background_color: "#F3EFE7",
    theme_color: "#F3EFE7",
    icons: [
      { src: "/img/favicon/android-icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/img/favicon/android-icon-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
