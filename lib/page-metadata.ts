import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const TITLE_MAX = 65;
const DESC_MAX = 165;

/**
 * Trim at a word boundary. Product titles ran to 101 characters and
 * descriptions to 350; Google truncates both, just not where we want.
 */
export function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s|,–—-]+$/, "");
}

/**
 * Per-route metadata for the marketing routes.
 *
 * The root layout declares `canonical: "/"`, and Next inherits a layout's
 * `alternates` into every descendant that does not declare its own. That is
 * how /products, /solutions, /certifications, /contact and all four
 * /solutions/<industry> pages ended up telling crawlers they were duplicates
 * of the homepage. Every route that needs a canonical of its own builds it
 * here instead of relying on the layout.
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
  const url = `${siteConfig.url}/${locale}${path}`;
  // The brand used to arrive via the layout's `%s | ExProof` template, which
  // stacked on top of titles that already carried it — 11 of 21 URLs measured
  // 66-82 characters. The template is gone, so the brand is appended here only
  // when it fits inside the 65-character limit.
  const brand = ` | ${siteConfig.shortName}`;
  const withBrand = title.includes(siteConfig.shortName)
    ? title
    : title.length + brand.length <= TITLE_MAX
      ? `${title}${brand}`
      : title;
  const t = clamp(withBrand, TITLE_MAX);
  const d = clamp(description, DESC_MAX);
  const ogLocale = locale === "ar" ? "ar_AR" : locale === "es" ? "es_ES" : locale === "ru" ? "ru_RU" : "en_US";
  const languages = Object.fromEntries(["en", "ar", "es", "ru"].map((lang) => [lang, `${siteConfig.url}/${lang}${path}`]));
  return {
    title: t,
    description: d,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      locale: ogLocale,
      url,
      title: t,
      description: d,
      siteName: siteConfig.name,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: t,
      description: d,
      images: [siteConfig.ogImage],
    },
  };
}
