import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import Page from "./CertificationsClient";

const META: Record<string, { title: string; desc: string }> = {
  en: {
    title: "ATEX, IECEx & UL 1203 Explosion-Proof Certifications",
    desc: "ATEX 2014/34/EU, IECEx Ex d IIC T6, UL 1203, IP68/IP69K, C5-M salt spray, EN 10204 3.1 material traceability, and hydrostatic pressure reports.",
  },
  de: {
    title: "ATEX-, IECEx- & UL-1203-Zertifizierungen | Ex d IIC T6",
    desc: "ATEX 2014/34/EU, IECEx Ex d IIC T6, UL 1203, IP68/IP69K, C5-M-Korrosionsschutz sowie EN-10204-3.1-Werkstoff- und Druckprüfzeugnisse.",
  },
  ar: {
    title: "شهادات ATEX وIECEx وUL 1203 للمعدات المقاومة للانفجار",
    desc: "وثائق الامتثال لمعايير ATEX 2014/34/EU وIECEx Ex d IIC T6 وUL 1203 وIP68/IP69K وشهادات EN 10204 3.1 والاختبار الهيدروستاتيكي.",
  },
  es: {
    title: "Certificaciones ATEX, IECEx y UL 1203 | Ex d IIC T6",
    desc: "Documentación ATEX 2014/34/UE, IECEx Ex d IIC T6, UL 1203, IP68/IP69K, C5-M, trazabilidad EN 10204 3.1 e informes hidrostáticos.",
  },
  ru: {
    title: "Сертификаты ATEX, IECEx и UL 1203 | Ex d IIC",
    desc: "Документация ATEX 2014/34/EU, IECEx Ex d IIC T6, UL 1203, IP68/IP69K, C5-M, сертификаты EN 10204 3.1 и отчёты гидроиспытаний.",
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
    path: "/certifications",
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
