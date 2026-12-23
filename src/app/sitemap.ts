import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-23T00:00:00.000Z");

  const staticRoutes = [
    "",
    "/services/",
    "/portfolio/",
    "/products/",
    "/about/",
    "/contact/",
  ];

  const serviceRoutes = servicesData.map((srv) => `/services/${srv.slug}/`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services/") ? 0.85 : 0.8,
  }));
}
