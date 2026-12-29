import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import Page from "./ProductsClient";

const META: Record<string, { title: string; desc: string }> = {
  en: {
    title: "Ex d IIC Camera Housings & Thermal Enclosures Catalog",
    desc: "ATEX & IECEx Ex d IIC T6 316L camera housings, dual-spectrum germanium thermal enclosures, C5-M marine housings, and stainless brackets.",
  },
  de: {
    title: "Produktkatalog: Ex-d-IIC- & Dual-Spektrum-Kameragehäuse",
    desc: "ATEX-/IECEx-zertifizierte 316L-Kameragehäuse, Germanium-Wärmebildgehäuse für H₂-Anlagen, C5-M-Marinegehäuse und Edelstahl-Halterungen.",
  },
  ar: {
    title: "كتالوج أغلفة الكاميرات المقاومة للانفجار والحرارية",
    desc: "أغلفة كاميرات 316L معتمدة ATEX وIECEx بتصنيف Ex d IIC T6، أغلفة حرارية مزدوجة الطيف بجرمانيوم، وأغلفة بحرية C5-M.",
  },
  es: {
    title: "Catálogo de Carcasas Ex d IIC y Térmicas Doble Espectro",
    desc: "Carcasas antideflagrantes ATEX/IECEx en acero 316L, carcasas térmicas de germanio para hidrógeno y envolventes marinas C5-M.",
  },
  ru: {
    title: "Каталог корпусов камер Ex d IIC и тепловизии",
    desc: "Взрывозащищённые корпуса 316L ATEX/IECEx, двухспектральные тепловизионные корпуса с германиевым окном и морские корпуса C5-M.",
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
    path: "/products",
    title: m.title,
    description: m.desc,
    keywords: [
      "explosion proof camera housing",
      "dual spectrum thermal Ex d IIC housing",
      "germanium window ATEX camera enclosure",
      "marine grade C5-M camera housing",
      "316L stainless steel PTZ housing",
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
