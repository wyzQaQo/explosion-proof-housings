import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import { getCopy } from "@/lib/localized-content";
import Page from "./CertificationsClient";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = getCopy(locale);
  return pageMetadata({
  locale,
  path: "/certifications",
   title: locale === "en" ? "ATEX, IECEx and UL Certifications | Explosion-Proof Equipment Compliance" : copy.page.certificationsTitle,
   description: locale === "en" ? "Full certification documentation for our hazardous-area camera housings and luminaires: ATEX Directive 2014/34/EU, IECEx, Ex d IIC T6, IP66/IP68, C5-M salt spray, plus material traceability and hydrostatic test reports." : copy.page.certificationsTitle,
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
