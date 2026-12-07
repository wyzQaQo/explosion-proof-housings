import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ProductDetailContent } from "./content";
import products from "@/data/products.json";
import { pageMetadata } from "@/lib/page-metadata";
import { getCopy } from "@/lib/localized-content";
import { getLocalizedData } from "@/lib/localized-data";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    products.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };

  // The name alone ran to 67 chars on some SKUs and the name plus the category
  // keyword to 101; pageMetadata clamps at a word boundary and adds the social
  // card, which this route never emitted (12 of 12 product pages had none).
  const copy = getCopy(locale);
  const localizedProduct = getLocalizedData(locale).products.find((p) => p.slug === slug) ?? product;
  return pageMetadata({
    locale,
    path: `/products/${product.slug}`,
    title: `${localizedProduct.name} ${localizedProduct.id === "marinecorr-titanium" ? (locale === "ar" ? "غلاف كاميرا من التيتانيوم المقاوم للتآكل" : locale === "es" ? "Carcasa de cámara de titanio resistente a la corrosión" : locale === "ru" ? "Корпус камеры из титанового сплава, устойчивый к коррозии" : "Titanium Corrosion-Resistant Camera Housing") : localizedProduct.category_keyword}`,
    description: localizedProduct.answer_lead,
    keywords: [
      localizedProduct.name,
      localizedProduct.category_keyword,
      localizedProduct.material,
      localizedProduct.exProofRating,
      localizedProduct.ipRating,
      ...localizedProduct.applications,
    ],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  return <ProductDetailContent slug={slug} locale={locale} />;
}
