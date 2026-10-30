import type { MetadataRoute } from "next";
import { SERVICES, SITE, WORK } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/work", "/pricing", "/estimate", "/about", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, priority: 0.9 })),
    ...WORK.map((w) => ({ url: `${SITE.url}/work/${w.slug}`, priority: 0.7 })),
  ];
}
