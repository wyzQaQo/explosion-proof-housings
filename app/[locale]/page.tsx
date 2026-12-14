import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import { getCopy } from "@/lib/localized-content";
import Page from "./HomeClient";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = getCopy(locale);
  return pageMetadata({
  locale,
  path: "",
   title: locale === "en" ? "Explosion-Proof Camera Housings | ATEX & IECEx Ex d IIC Manufacturer" : `${copy.page.productsTitle} | ExProof`,
   description: locale === "en" ? "316L stainless steel explosion-proof and marine-grade PTZ camera housings, hazardous-area LED luminaires, junction boxes and cable glands. ATEX, IECEx and Ex d IIC certified for oil and gas, petrochemical and offshore installations." : copy.page.productsTitle,
  keywords: [
    "explosion proof camera housing",
    "ATEX camera enclosure",
    "IECEx Ex d housing",
    "316L stainless steel camera housing",
    "hazardous area PTZ enclosure",
    "marine grade camera housing",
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
