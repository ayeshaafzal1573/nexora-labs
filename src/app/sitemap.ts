import type { MetadataRoute } from "next";
import { BRAND } from "@/config/brand";
import { SERVICES, WORK } from "@/config/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const { features } = BRAND;
  const pages = ["", "/services", "/about", "/contact", features.work && "/work", features.pricing && "/pricing", features.estimator && "/estimate"].filter(
    (p): p is string => typeof p === "string",
  );
  return [
    ...pages.map((p) => ({ url: `${BRAND.url}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...SERVICES.map((s) => ({ url: `${BRAND.url}/services/${s.slug}`, priority: 0.9 })),
    ...(features.work ? WORK.map((w) => ({ url: `${BRAND.url}/work/${w.slug}`, priority: 0.7 })) : []),
  ];
}
