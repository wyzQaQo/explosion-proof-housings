import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import Page from "./HomeClient";

const META: Record<string, { title: string; desc: string }> = {
  en: {
    title: "ATEX & IECEx Ex d IIC Explosion-Proof Camera Housings",
    desc: "316L stainless steel Ex d IIC T6 explosion-proof & dual-spectrum thermal camera housings for hydrogen electrolyzers, oil & gas, and offshore sites.",
  },
  de: {
    title: "ATEX & IECEx Ex-d-IIC Kameragehäuse & Wärmebildschutz",
    desc: "Explosionsgeschützte 316L-Kameragehäuse & Dual-Spektrum-Wärmebildgehäuse (Ex d IIC T6) für Wasserstoff-Elektrolyseure, Raffinerien & Offshore.",
  },
  ar: {
    title: "أغلفة كاميرات مقاومة للانفجار وحرارية Ex d IIC",
    desc: "أغلفة كاميرات 316L مقاومة للانفجار وحرارية مزدوجة الطيف Ex d IIC T6 لمحللات الهيدروجين والنفط والغاز والمنصات البحرية.",
  },
  es: {
    title: "Carcasas Antideflagrantes y Térmicas Ex d IIC | ATEX",
    desc: "Carcasas 316L Ex d IIC T6 antideflagrantes y térmicas de doble espectro para electrolizadores de hidrógeno, refinerías y plataformas offshore.",
  },
  ru: {
    title: "Взрывозащищённые корпуса камер Ex d IIC | ATEX",
    desc: "Взрывозащищённые и двухспектральные тепловизионные корпуса 316L (Ex d IIC T6) для водородных электролизёров, НПЗ и морских платформ.",
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const m = META[locale] ?? META.en;
  return pageMetadata({
    locale,
    path: "",
    title: m.title,
    description: m.desc,
    keywords: [
      "explosion proof camera housing",
      "hydrogen electrolyzer thermal camera housing",
      "ATEX Ex d IIC T6 dual spectrum housing",
      "IECEx 316L stainless steel camera enclosure",
      "offshore thermal explosion-proof PTZ",
      "marine grade C5-M camera housing",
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
