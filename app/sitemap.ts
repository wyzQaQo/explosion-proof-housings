import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import products from "@/data/products.json";
import solutions from "@/data/solutions.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const locales = ["en", "ar", "ru", "es"] as const;
  const lastModified = new Date();

  const staticPaths = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/products", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/solutions", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/certifications", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/guides", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/guides/atex-zone-1-vs-zone-2", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/guides/how-explosion-proof-cameras-work", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/guides/explosion-proof-housing-for-axis-ptz", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/articles", changeFrequency: "weekly" as const, priority: 0.8 },
  ];

  const staticPages = locales.flatMap((locale) =>
    staticPaths.map(({ path, changeFrequency, priority }) => ({
      url: `${baseUrl}/${locale}${path === "" ? "" : path}`,
      lastModified,
      changeFrequency,
      priority,
    }))
  );

  // Product detail pages (pillar: /products) — one URL per locale.
  const productPages = locales.flatMap((locale) =>
    products.map((p) => ({
      url: `${baseUrl}/${locale}/products/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p.featured ? 0.9 : 0.75,
    }))
  );

  // Solution detail pages (pillar: /solutions) — one URL per locale.
  const solutionPages = locales.flatMap((locale) =>
    solutions.map((s) => ({
      url: `${baseUrl}/${locale}/solutions/${s.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }))
  );

  return [...staticPages, ...productPages, ...solutionPages];
}
