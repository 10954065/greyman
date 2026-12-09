import type { MetadataRoute } from "next";

import { site } from "@/data/site";

/** Web app manifest: GREYMAN can be added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GREYMAN | The New Luxury",
    short_name: "GREYMAN",
    description: site.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f7f6f2",
    theme_color: "#f7f6f2",
    categories: ["shopping", "lifestyle", "fashion"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
