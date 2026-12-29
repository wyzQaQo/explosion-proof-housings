import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import { getAllArticles } from "@/lib/articles";

const UI: Record<
  string,
  {
    eyebrow: string;
    title: string;
    desc: string;
    empty: string;
    emptyDesc: string;
    readMore: string;
  }
> = {
  en: {
    eyebrow: "Technical Articles & Guides",
    title: "Articles & Technical Guides",
    desc: "Application notes, certification guidance and engineering deep-dives for explosion-proof and dual-spectrum thermal camera housings in hazardous areas.",
    empty: "No published articles yet",
    emptyDesc: "Technical articles and guides are being prepared and will appear here.",
    readMore: "Read article",
  },
  de: {
    eyebrow: "Fachartikel & Technische Leitfäden",
    title: "Fachartikel & Ex-Leitfäden",
    desc: "Anwendungshinweise, Zertifizierungspraxis und Auslegungshilfen für explosionsgeschützte und Dual-Spektrum-Wärmebild-Kameragehäuse in Ex-Zonen.",
    empty: "Noch keine Fachartikel veröffentlicht",
    emptyDesc: "Technische Leitfäden und Anwendungsberichte erscheinen in Kürze an dieser Stelle.",
    readMore: "Artikel lesen",
  },
  ar: {
    eyebrow: "مقالات وأدلة فنية",
    title: "المقالات والأدلة الفنية",
    desc: "ملاحظات تطبيقية وإرشادات اعتماد وتحليلات هندسية لأغلفة الكاميرات المقاومة للانفجار والبحرية في المناطق الخطرة.",
    empty: "لا توجد مقالات منشورة بعد",
    emptyDesc: "تُعد المقالات والأدلة الفنية وستظهر هنا.",
    readMore: "اقرأ المقال",
  },
  es: {
    eyebrow: "Artículos y guías técnicas",
    title: "Artículos y guías técnicas",
    desc: "Notas de aplicación, orientación sobre certificación y análisis de ingeniería para carcasas de cámara a prueba de explosión y de grado marino en áreas peligrosas.",
    empty: "Aún no hay artículos publicados",
    emptyDesc: "Los artículos técnicos y las guías están en preparación y aparecerán aquí.",
    readMore: "Leer artículo",
  },
  ru: {
    eyebrow: "Технические статьи и руководства",
    title: "Статьи и технические руководства",
    desc: "Заметки по применению, рекомендации по сертификации и инженерный анализ взрывозащищённых и морских корпусов камер для опасных зон.",
    empty: "Опубликованных статей пока нет",
    emptyDesc: "Технические статьи и руководства готовятся и появятся здесь.",
    readMore: "Читать статью",
  },
};

// Static-only (build-time pre-render); see lib/articles.ts.
export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const ui = UI[locale] ?? UI.en;
  return pageMetadata({
    locale,
    path: "/articles",
    title: ui.title,
    description: ui.desc,
  });
}

export default async function ArticlesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ui = UI[locale] ?? UI.en;
  const articles = getAllArticles(locale);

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
        {articles.length === 0 ? (
          <div className="mt-12 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h2 className="font-sans text-2xl font-bold text-zinc-100">
              {ui.empty}
            </h2>
            <p className="mt-4 leading-7 text-zinc-400">{ui.emptyDesc}</p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {articles.map((a) => (
              <Link
                key={a.slug}
                href={`/articles/${a.slug}`}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-amber-500/30"
              >
                <h2 className="font-sans text-xl font-bold text-zinc-100">
                  {a.title}
                </h2>
                <p className="mt-3 leading-7 text-zinc-400">{a.description}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-amber-500">
                  {a.publishedAt ? a.publishedAt : ui.readMore}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
