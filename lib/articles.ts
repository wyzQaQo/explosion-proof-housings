import fs from "fs";
import path from "path";
import matter from "gray-matter";

/**
 * Article loader for the /articles routes.
 *
 * Content source is `content/articles/*.mdx`, the same files the GEOFlow
 * content receiver (`app/api/geoflow/content/route.ts`) writes. The Cloudflare
 * Worker has no persistent filesystem, so these files are read at BUILD time
 * and pre-rendered into static assets (see `dynamicParams = false` on the
 * [slug] page); the body of a published article therefore travels through the
 * repository and the build, not through a runtime write.
 *
 * Locale support: a locale-specific file `content/articles/<locale>/<slug>.mdx`
 * wins; otherwise the shared `content/articles/<slug>.mdx` (English source,
 * what the GEOFlow writer produces today) is used for every locale.
 */

export type Article = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  keywords: string[];
  author: string;
  featuredImage?: string;
  category?: string;
  /** Markdown body (frontmatter stripped). */
  content: string;
  locale?: string;
};

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

function safeSlugs(locale?: string): string[] {
  const dir = locale ? path.join(ARTICLES_DIR, locale) : ARTICLES_DIR;
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => f.replace(/\.mdx$/, ""));
  } catch {
    return [];
  }
}

function readArticle(slug: string, locale?: string): Article | null {
  const candidates = locale
    ? [
        path.join(ARTICLES_DIR, locale, `${slug}.mdx`),
        path.join(ARTICLES_DIR, `${slug}.mdx`),
      ]
    : [path.join(ARTICLES_DIR, `${slug}.mdx`)];

  for (const file of candidates) {
    if (!fs.existsSync(file)) continue;
    const raw = fs.readFileSync(file, "utf-8");
    const { data, content } = matter(raw);
    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      publishedAt: String(data.publishedAt ?? data.published_at ?? ""),
      keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
      author: String(data.author ?? ""),
      featuredImage: data.featuredImage ? String(data.featuredImage) : undefined,
      category: data.category ? String(data.category) : undefined,
      content,
      locale,
    };
  }
  return null;
}

/** All articles for a locale, newest published first. Empty when none exist. */
export function getAllArticles(locale?: string): Article[] {
  let slugs = safeSlugs(locale);
  // Prefer a locale-specific directory; fall back to the shared English source.
  if (slugs.length === 0) slugs = safeSlugs();
  return slugs
    .map((slug) => readArticle(slug, locale))
    .filter((a): a is Article => a !== null)
    .sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));
}

export function getArticle(slug: string, locale?: string): Article | null {
  return readArticle(slug, locale);
}
