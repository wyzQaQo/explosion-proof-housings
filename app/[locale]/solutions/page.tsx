import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import Page from "./SolutionsClient";

const META: Record<string, { title: string; desc: string }> = {
  en: {
    title: "Hazardous-Area Solutions: Hydrogen, Oil & Gas, Offshore",
    desc: "Engineered Ex d IIC T6 surveillance & dual-spectrum thermal packages for hydrogen electrolyzers, refineries, chemical plants, and offshore platforms.",
  },
  de: {
    title: "Branchenlösungen: Wasserstoff, Raffinerien & Offshore",
    desc: "Ex-d-IIC-T6-Kameraschutz- und Dual-Spektrum-Wärmebildlösungen für H₂-Elektrolyseure, Raffinerien, Chemieparks und Offshore-Plattformen.",
  },
  ar: {
    title: "حلول المناطق الخطرة: الهيدروجين والنفط والمنصات البحرية",
    desc: "حلول مراقبة وحماية حرارية مزدوجة الطيف Ex d IIC T6 لمحللات الهيدروجين ومصافي النفط والمنصات البحرية والمصانع الكيميائية.",
  },
  es: {
    title: "Soluciones Ex d IIC: Hidrógeno, Petróleo y Offshore",
    desc: "Paquetes antideflagrantes y térmicos de doble espectro Ex d IIC T6 para electrolizadores H₂, refinerías, química y plataformas offshore.",
  },
  ru: {
    title: "Решения Ex d IIC: водород, НПЗ и шельф",
    desc: "Системы взрывозащищённого и двухспектрального тепловизионного контроля Ex d IIC T6 для водородных электролизёров, НПЗ и платформ.",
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
    path: "/solutions",
    title: m.title,
    description: m.desc,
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
