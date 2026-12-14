import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import { getCopy } from "@/lib/localized-content";
import Page from "./SolutionsClient";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = getCopy(locale);
  return pageMetadata({
  locale,
  path: "/solutions",
   title: locale === "en" ? "Hazardous-Area Surveillance Solutions by Industry | Oil & Gas, Marine, Chemical" : copy.page.solutionsTitle,
   description: locale === "en" ? "Explosion-proof camera and equipment packages engineered for oil and gas refineries, offshore platforms, chemical plants and border security perimeters. Zone 1 and Zone 2 certified, C5-M corrosion rated." : copy.page.solutionsTitle,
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
