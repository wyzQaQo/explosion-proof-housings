import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";

type Locale = "en" | "ar" | "es" | "ru";

const UI: Record<
  Locale,
  { eyebrow: string; title: string; desc: string }
> = {
  en: {
    eyebrow: "Technical Guides",
    title: "Explosion-Proof Camera Guides",
    desc: "Technical buying guides for explosion-proof camera housings: how they work, ATEX zones and Axis PTZ compatibility.",
  },
  ar: {
    eyebrow: "أدلة فنية",
    title: "أدلة الكاميرات المقاومة للانفجار",
    desc: "أدلة شراء فنية لأغلفة الكاميرات المقاومة للانفجار: كيف تعمل، ومناطق ATEX، وتوافق Axis PTZ.",
  },
  es: {
    eyebrow: "Guías técnicas",
    title: "Guías de cámaras a prueba de explosión",
    desc: "Guías técnicas de compra para carcasas de cámara a prueba de explosión: cómo funcionan, zonas ATEX y compatibilidad Axis PTZ.",
  },
  ru: {
    eyebrow: "Технические руководства",
    title: "Руководства по взрывозащищённым камерам",
    desc: "Технические руководства по подбору взрывозащищённых корпусов камер: как работают, зоны ATEX и совместимость с Axis PTZ.",
  },
};

interface GuideEntry {
  slug: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}

const guides: GuideEntry[] = [
  {
    slug: "how-explosion-proof-cameras-work",
    title: {
      en: "How Explosion-Proof Cameras Work: Types, Ratings & Selection",
      ar: "كيف تعمل الكاميرات المقاومة للانفجار: الأنواع والتصنيفات والاختيار",
      es: "Cómo funcionan las cámaras a prueba de explosión: tipos, clasificaciones y selección",
      ru: "Как работают взрывозащищённые камеры: типы, классы и выбор",
    },
    description: {
      en: "How explosion-proof camera housings work: Ex d flameproof protection, gas groups, T-classes, IP68/IP69K sealing and selection criteria for hazardous-area cameras.",
      ar: "كيف تعمل أغلفة الكاميرات المقاومة للانفجار: حماية Ex d ضد اللهب ومجموعات الغاز وفئات الحرارة وعزل IP68/IP69K ومعايير الاختيار لكاميرات المناطق الخطرة.",
      es: "Cómo funcionan las carcasas de cámara a prueba de explosión: protección antideflagrante Ex d, grupos de gas, clases de temperatura, sellado IP68/IP69K y criterios de selección para cámaras en áreas peligrosas.",
      ru: "Как работают взрывозащищённые корпуса камер: взрывонепроницаемая защита Ex d, газовые группы, температурные классы, герметизация IP68/IP69K и критерии выбора камер для опасных зон.",
    },
  },
  {
    slug: "explosion-proof-housing-for-axis-ptz",
    title: {
      en: "Explosion-Proof Camera Housing for Axis PTZ (316L)",
      ar: "غلاف كاميرا مقاوم للانفجار لكاميرا Axis PTZ (316L)",
      es: "Carcasa de cámara a prueba de explosión para Axis PTZ (316L)",
      ru: "Взрывозащищённый корпус камеры для Axis PTZ (316L)",
    },
    description: {
      en: "How to fit an Axis PTZ camera in an explosion-proof housing: 316L stainless construction, mounting, cable entries and IP68/IP69K sealing for Zone 1/2 installations.",
      ar: "كيفية تركيب كاميرا Axis PTZ في غلاف مقاوم للانفجار: بناء الفولاذ 316L والتثبيت ومداخل الكبل وعزل IP68/IP69K لتركيبات Zone 1/2.",
      es: "Cómo instalar una cámara Axis PTZ en una carcasa a prueba de explosión: acero inoxidable 316L, montaje, prensaestopas y sellado IP68/IP69K para instalaciones Zone 1/2.",
      ru: "Как установить камеру Axis PTZ во взрывозащищённый корпус: нержавеющая сталь 316L, монтаж, кабельные вводы и герметизация IP68/IP69K для установок в зонах 1 и 2.",
    },
  },
  {
    slug: "atex-zone-1-vs-zone-2",
    title: {
      en: "ATEX Zone 1 vs Zone 2 Camera Housing Guide",
      ar: "دليل غلاف الكاميرا ATEX للمنطقة 1 والمنطقة 2",
      es: "Guía de carcasas ATEX: Zona 1 frente a Zona 2",
      ru: "Руководство по корпусам ATEX: зона 1 и зона 2",
    },
    description: {
      en: "A practical guide to selecting explosion-proof camera housings for ATEX Zone 1 and Zone 2 installations using the documented Ex d, Ex tb and T6 classifications.",
      ar: "دليل عملي لاختيار أغلفة الكاميرات المقاومة للانفجار لتركيبات ATEX في المنطقة 1 والمنطقة 2 اعتماداً على تصنيفات Ex d وEx tb وT6 الموثقة.",
      es: "Guía práctica para seleccionar carcasas de cámara a prueba de explosión para instalaciones ATEX de Zona 1 y Zona 2 usando las clasificaciones documentadas Ex d, Ex tb y T6.",
      ru: "Практическое руководство по выбору взрывозащищённых корпусов камер для установок ATEX зоны 1 и зоны 2 на основе документированных обозначений Ex d, Ex tb и T6.",
    },
  },
];

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const ui = UI[locale as Locale] ?? UI.en;
  return pageMetadata({
    locale,
    path: "/guides",
    title: ui.title,
    description: ui.desc,
  });
}

export default async function GuidesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ui = UI[locale as Locale] ?? UI.en;

  return (
    <div className="min-h-screen bg-zinc-950 px-6 pb-24 pt-32 text-zinc-300">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-500">
          {ui.eyebrow}
        </p>
        <h1 className="mt-4 font-sans text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          {ui.title}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400">
          {ui.desc}
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-amber-500/30"
            >
              <h2 className="font-sans text-xl font-bold text-zinc-100">
                {g.title[locale as Locale] ?? g.title.en}
              </h2>
              <p className="mt-3 leading-7 text-zinc-400">
                {g.description[locale as Locale] ?? g.description.en}
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-amber-500">
                {locale === "en"
                  ? "Read guide"
                  : locale === "ar"
                    ? "اقرأ الدليل"
                    : locale === "es"
                      ? "Leer guía"
                      : "Читать руководство"}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
