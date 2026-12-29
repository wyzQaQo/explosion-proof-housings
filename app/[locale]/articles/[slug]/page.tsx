import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import { getAllArticles, getArticle } from "@/lib/articles";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const UI: Record<
  string,
  { back: string; published: string; by: string }
> = {
  en: { back: "Back to Articles", published: "Published", by: "By" },
  de: { back: "Zurück zu den Fachartikeln", published: "Veröffentlicht", by: "Autor" },
  ar: { back: "العودة إلى المقالات", published: "نُشر", by: "بقلم" },
  es: { back: "Volver a los artículos", published: "Publicado", by: "Por" },
  ru: { back: "Назад к статьям", published: "Опубликовано", by: "Автор" },
};

// The Cloudflare Worker has no persistent filesystem, so every article must be
// pre-rendered into static assets at build time (see lib/articles.ts). This
// forces static rendering and keeps any runtime fs access impossible.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllArticles().map((a) => ({ locale, slug: a.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticle(slug, locale);
  if (!article) return { title: "Article Not Found" };
  return pageMetadata({
    locale,
    path: `/articles/${article.slug}`,
    title: article.title,
    description: article.description || article.title,
    keywords: article.keywords,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const article = getArticle(slug, locale);
  if (!article) notFound();
  const ui = UI[locale] ?? UI.en;

  return (
    <article className="min-h-screen bg-zinc-950 px-6 pb-24 pt-32 text-zinc-300">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/articles"
          className="font-mono text-xs uppercase tracking-[0.25em] text-amber-500 hover:text-amber-400"
        >
          {ui.back}
        </Link>
        <h1 className="mt-4 font-sans text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
          {article.publishedAt
            ? `${ui.published} ${article.publishedAt}`
            : ""}
          {article.publishedAt && article.author ? " · " : ""}
          {article.author ? `${ui.by} ${article.author}` : ""}
        </p>
        {article.description ? (
          <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400">
            {article.description}
          </p>
        ) : null}
        <div className="prose prose-invert mt-12 max-w-none prose-headings:text-zinc-100 prose-p:text-zinc-400 prose-strong:text-zinc-200 prose-a:text-amber-400 prose-li:text-zinc-400 prose-code:text-amber-300 prose-pre:bg-white/[0.03] prose-th:text-zinc-200 prose-td:text-zinc-400 prose-blockquote:border-amber-500/40">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {article.content}
          </ReactMarkdown>
        </div>
      </div>
    </article>
  );
}
