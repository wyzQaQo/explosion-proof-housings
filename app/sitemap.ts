import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { getAllArticles } from "@/lib/articles";
import products from "@/data/products.json";
import solutions from "@/data/solutions.json";

function buildAlternates(baseUrl: string, path: string) {
  return {
    languages: {
      ...Object.fromEntries(
        routing.locales.map((lang) => [lang, `${baseUrl}/${lang}${path}`])
      ),
      "x-default": `${baseUrl}/en${path}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const locales = routing.locales;
  const lastModified = new Date();

  const staticPaths = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/products", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/solutions", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/certifications", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/guides/atex-zone-1-vs-zone-2", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/articles", changeFrequency: "weekly" as const, priority: 0.8 },
  ];

  const staticPages = locales.flatMap((locale) =>
    staticPaths.map(({ path, changeFrequency, priority }) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: buildAlternates(baseUrl, path),
    }))
  );

  const productPages = locales.flatMap((locale) =>
    products.map((p) => {
      const path = `/products/${p.slug}`;
      return {
        url: `${baseUrl}/${locale}${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: p.featured ? 0.9 : 0.75,
        alternates: buildAlternates(baseUrl, path),
      };
    })
  );

  const solutionPages = locales.flatMap((locale) =>
    solutions.map((s) => {
      const path = `/solutions/${s.slug}`;
      return {
        url: `${baseUrl}/${locale}${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.85,
        alternates: buildAlternates(baseUrl, path),
      };
    })
  );

  const articles = getAllArticles();
  const articlePages = locales.flatMap((locale) =>
    articles.map((a) => {
      const path = `/articles/${a.slug}`;
      return {
        url: `${baseUrl}/${locale}${path}`,
        lastModified: a.publishedAt ? new Date(a.publishedAt) : lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: buildAlternates(baseUrl, path),
      };
    })
  );

  return [...staticPages, ...productPages, ...solutionPages, ...articlePages];
}
