import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { MARKETPLACE_CATEGORIES } from "@/lib/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/categories",
    "/how-it-works",
    "/features",
    "/download",
    "/partner",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms",
    "/account-deletion",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: route === "" ? 1.0 : route === "/download" || route === "/categories" ? 0.9 : 0.7,
  }));

  const categoryRoutes = MARKETPLACE_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/categories/${cat.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes];
}
