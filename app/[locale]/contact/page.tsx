import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import { getCopy } from "@/lib/localized-content";
import Page from "./ContactClient";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = getCopy(locale);
  return pageMetadata({
  locale,
  path: "/contact",
   title: locale === "en" ? "Explosion-Proof Housing Quotation | Contact ExProof Engineering" : copy.page.contactTitle,
   description: locale === "en" ? "Send your hazardous-area classification, enclosure size and certification requirements for an explosion-proof housing quotation and custom CNC review." : copy.page.contactTitle,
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
