import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import { SolutionDetailContent } from "./content";
import solutions from "@/data/solutions.json";
import { getCopy } from "@/lib/localized-content";
import { getLocalizedData } from "@/lib/localized-data";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    solutions.map((s) => ({ locale, industry: s.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; industry: string }>;
}): Promise<Metadata> {
  const { locale, industry } = await params;
  const solution = solutions.find((s) => s.slug === industry);
  if (!solution) return {};

  // Without this the root layout canonical ("/") is inherited and all four
  // industry pages declare themselves duplicates of the homepage.
  const copy = getCopy(locale);
  const localizedSolution =
    getLocalizedData(locale).solutions.find((s) => s.slug === industry) ?? solution;
  return pageMetadata({
    locale,
    path: `/solutions/${solution.slug}`,
    title: `${localizedSolution.name} — ${copy.page.solutionsTitle}`,
    description: `${localizedSolution.headline} ${localizedSolution.subheadline}`.slice(0, 300),
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ locale: string; industry: string }>;
}) {
  const { locale, industry } = await params;
  setRequestLocale(locale);
  return <SolutionDetailContent industry={industry} locale={locale} />;
}
