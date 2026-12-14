import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kamea | Beautiful Finds for Everyday Living",
    short_name: "Kamea",
    description: "Thoughtfully selected lifestyle pieces, gifts, and handmade-inspired finds for everyday living.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#faf8f4",
    icons: [
      { src: "/kamea.logo.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/kamea.logo.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
