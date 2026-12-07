import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import { getCopy } from "@/lib/localized-content";
import Page from "./ProductsClient";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = getCopy(locale);
  return pageMetadata({
  locale,
  path: "/products",
   title: locale === "en" ? "Explosion-Proof Camera Housings & Hazardous-Area Equipment Catalogue" : copy.page.productsTitle,
   description: locale === "en" ? "ATEX and IECEx certified explosion-proof camera housings, marine-grade enclosures, hazardous-area LED luminaires, junction boxes and cable glands in 316L stainless steel. Full material traceability and certification documents with every unit." : copy.page.productsTitle,
  keywords: [
    "explosion proof camera housing",
    "ATEX junction box",
    "Ex d cable gland",
    "hazardous area LED light",
    "marine grade camera enclosure",
    "316L stainless steel housing",
  ],
  });
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Page />;
}
