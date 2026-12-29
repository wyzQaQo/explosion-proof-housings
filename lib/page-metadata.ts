import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";

/**
 * Per-market SEO title and description width limits aligned with seo-suite markets.json.
 */
const MARKET_LIMITS: Record<string, { title: number; desc: number; ogLocale: string }> = {
  en: { title: 60, desc: 155, ogLocale: "en_US" },
  de: { title: 65, desc: 150, ogLocale: "de_DE" },
  ar: { title: 60, desc: 155, ogLocale: "ar_AE" },
  es: { title: 60, desc: 155, ogLocale: "es_ES" },
  ru: { title: 55, desc: 160, ogLocale: "ru_RU" },
};

/**
 * Trim at a word boundary to fit the target market's display width budget.
 */
export function clamp(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s|,–—:;-]+$/, "");
}

/**
 * Per-route metadata with self-referencing HTTPS canonical and 100% reciprocal
 * hreflang links + x-default pointing to the English canonical baseline.
 */
export function pageMetadata({
  locale = "en",
  path,
  title,
  description,
  keywords,
}: {
  locale?: string;
  /** Path with a leading slash; "" for the homepage. */
  path: string;
  title: string;
  description: string;
  keywords?: string[];
}): Metadata {
  const limits = MARKET_LIMITS[locale] ?? MARKET_LIMITS.en;
  const normalizedPath = path === "/" ? "" : path;
  const url = `${siteConfig.url}/${locale}${normalizedPath}`;
  const brand = ` | ${siteConfig.shortName}`;
  const withBrand = title.includes(siteConfig.shortName)
    ? title
    : title.length + brand.length <= limits.title
      ? `${title}${brand}`
      : title;
  const t = clamp(withBrand, limits.title);
  const d = clamp(description, limits.desc);

  const languages: Record<string, string> = {
    ...Object.fromEntries(
      routing.locales.map((lang) => [lang, `${siteConfig.url}/${lang}${normalizedPath}`])
    ),
    "x-default": `${siteConfig.url}/en${normalizedPath}`,
  };

  return {
    title: t,
    description: d,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      locale: limits.ogLocale,
      url,
      title: t,
      description: d,
      siteName: siteConfig.name,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: t }],
    },
    twitter: {
      card: "summary_large_image",
      title: t,
      description: d,
      images: [siteConfig.ogImage],
    },
  };
}
