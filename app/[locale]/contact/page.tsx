import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import Page from "./ContactClient";

const META: Record<string, { title: string; desc: string }> = {
  en: {
    title: "Request Ex d Camera Housing Quote & CAD Review",
    desc: "Send your hazardous zone, camera dimensions, and ATEX/IECEx requirements to sales@100excam.com or WhatsApp +1 (786) 408-2951 for a 12-hour quote.",
  },
  de: {
    title: "Angebot & CAD-Prüfung für Ex-Kameragehäuse anfordern",
    desc: "Senden Sie Ex-Zone, Kameramaße und ATEX-/IECEx-Anforderungen an sales@100excam.com oder WhatsApp +1 (786) 408-2951 — Antwort binnen 12 h.",
  },
  ar: {
    title: "طلب عرض سعر لغلاف كاميرا مقاوم للانفجار ومراجعة CAD",
    desc: "أرسلوا تصنيف المنطقة الخطرة وأبعاد الكاميرا إلى sales@100excam.com أو واتساب +1 (786) 408-2951 للحصول على عرض هندسي خلال 12 ساعة.",
  },
  es: {
    title: "Solicitar Cotización de Carcasas Ex d y Revisión CAD",
    desc: "Envíe zona peligrosa, dimensiones de cámara y requisitos ATEX/IECEx a sales@100excam.com o WhatsApp +1 (786) 408-2951 en 12 horas.",
  },
  ru: {
    title: "Запросить расчёт корпуса Ex d и проверку CAD",
    desc: "Отправьте класс зоны, габариты камеры и требования ATEX/IECEx на sales@100excam.com или WhatsApp +1 (786) 408-2951 — ответ за 12 часов.",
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
    path: "/contact",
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
