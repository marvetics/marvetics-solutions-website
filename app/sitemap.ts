import type { MetadataRoute } from "next";
import { serviceCategories } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://marvetics.com";
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/academy",
    "/blog",
    "/contact",
    "/consultation",
    "/privacy-policy",
    "/terms",
  ];

  const serviceRoutes = serviceCategories.map((s) => `/services/${s.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));
}
