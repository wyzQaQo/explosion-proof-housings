import productsEn from "@/data/products.json";
import solutionsEn from "@/data/solutions.json";
import faqsEn from "@/data/faqs.json";
import certificationsEn from "@/data/certifications.json";
import faqsAr from "@/data/locales/ar/faqs.json";
import faqsEs from "@/data/locales/es/faqs.json";
import faqsRu from "@/data/locales/ru/faqs.json";
import certificationsAr from "@/data/locales/ar/certifications.json";
import certificationsEs from "@/data/locales/es/certifications.json";
import certificationsRu from "@/data/locales/ru/certifications.json";
import solutionsAr from "@/data/locales/ar/solutions.json";
import solutionsEs from "@/data/locales/es/solutions.json";
import solutionsRu from "@/data/locales/ru/solutions.json";
import productsAr from "@/data/locales/ar/products-overrides.json";
import productsEs from "@/data/locales/es/products-overrides.json";
import productsRu from "@/data/locales/ru/products-overrides.json";
import productsAr2 from "@/data/locales/ar/products-overrides-2.json";
import productsEs2 from "@/data/locales/es/products-overrides-2.json";
import productsRu2 from "@/data/locales/ru/products-overrides-2.json";
import productsAr3 from "@/data/locales/ar/products-overrides-3.json";
import productsEs3 from "@/data/locales/es/products-overrides-3.json";
import productsRu3 from "@/data/locales/ru/products-overrides-3.json";
import productsAr4 from "@/data/locales/ar/products-overrides-4.json";
import productsEs4 from "@/data/locales/es/products-overrides-4.json";
import productsRu4 from "@/data/locales/ru/products-overrides-4.json";
import productsAr5 from "@/data/locales/ar/products-overrides-5.json";
import productsEs5 from "@/data/locales/es/products-overrides-5.json";
import productsRu5 from "@/data/locales/ru/products-overrides-5.json";
import productsAr6 from "@/data/locales/ar/products-overrides-6.json";
import productsEs6 from "@/data/locales/es/products-overrides-6.json";
import productsRu6 from "@/data/locales/ru/products-overrides-6.json";
import productTechAr from "@/data/locales/ar/product-tech.json";
import productTechEs from "@/data/locales/es/product-tech.json";
import productTechRu from "@/data/locales/ru/product-tech.json";
import certTechAr from "@/data/locales/ar/certification-tech.json";
import certTechEs from "@/data/locales/es/certification-tech.json";
import certTechRu from "@/data/locales/ru/certification-tech.json";
import certLabelsAr from "@/data/locales/ar/certification-labels.json";
import certLabelsEs from "@/data/locales/es/certification-labels.json";
import certLabelsRu from "@/data/locales/ru/certification-labels.json";

type LocaleOverride = Record<string, Record<string, unknown>>;

interface ProductTech {
  material: Record<string, string>;
  materialGrade: Record<string, string>;
  finish: Record<string, string>;
  weight: Record<string, string>;
  exProofRating: Record<string, string>;
  ipRating: Record<string, string>;
  dimensions: Record<string, string>;
  compatibility: Record<string, string>;
}

interface CertTech {
  fullName: Record<string, string>;
  technicalDetails: Record<string, string>;
  markingExample: Record<string, string>;
}

const certLabels: Record<string, Record<string, string>> = {
  ar: certLabelsAr,
  es: certLabelsEs,
  ru: certLabelsRu,
};
const productOverrides: Record<string, LocaleOverride> = {
  ar: { ...productsAr, ...productsAr2, ...productsAr3, ...productsAr4, ...productsAr5, ...productsAr6 },
  es: { ...productsEs, ...productsEs2, ...productsEs3, ...productsEs4, ...productsEs5, ...productsEs6 },
  ru: { ...productsRu, ...productsRu2, ...productsRu3, ...productsRu4, ...productsRu5, ...productsRu6 },
};

// Exact English-source-string -> translation. Every visible technical string
// is translated as a whole sentence, so standard numbers, ratings, model
// names and measured values survive untouched while the prose is natural.
const productTech: Record<string, ProductTech> = {
  ar: productTechAr as ProductTech,
  es: productTechEs as ProductTech,
  ru: productTechRu as ProductTech,
};

const certTech: Record<string, CertTech> = {
  ar: certTechAr as CertTech,
  es: certTechEs as CertTech,
  ru: certTechRu as CertTech,
};

type MergedProduct = Omit<(typeof productsEn)[number], "comparison"> & {
  comparison: {
    ours_label: string;
    alternative_label: string;
    rows: { dimension: string; ours: string; alternative: string }[];
  };
  isAtExCertified: boolean;
};
type MergedCertification = {
  id: string;
  name: string;
  fullName: string;
  description: string;
  category: string;
  icon: string;
  applicableProducts: string[];
  technicalDetails?: { [k: string]: string | undefined };
  technicalDetailLabels?: { [k: string]: string | undefined };
  markingExample?: string;
};

function mergeProducts(locale: string): MergedProduct[] {
  const overrides = productOverrides[locale] ?? {};
  const categoryNames: Record<string, Record<string, string>> = {
    ar: { "Explosion-Proof": "مقاوم للانفجار", "Marine-Grade": "بحري", "Explosion-Proof Light": "مصباح مقاوم للانفجار", "Junction Box": "صندوق توصيل", "Cable Gland": "مُدخل كبل" },
    es: { "Explosion-Proof": "Antideflagrante", "Marine-Grade": "Grado Marino", "Explosion-Proof Light": "Luz antideflagrante", "Junction Box": "Caja de conexiones", "Cable Gland": "Prensaestopas" },
    ru: { "Explosion-Proof": "Взрывозащищённое исполнение", "Marine-Grade": "Морское исполнение", "Explosion-Proof Light": "Взрывозащищённый светильник", "Junction Box": "Соединительная коробка", "Cable Gland": "Кабельный ввод" },
  };
  const keywords: Record<string, Record<string, string>> = {
    ar: { "Explosion-Proof PTZ Camera Housing": "غلاف كاميرا PTZ مقاوم للانفجار", "Marine-Grade PTZ Camera Enclosure": "غلاف كاميرا PTZ بحري", "Explosion-Proof Fixed Camera Housing": "غلاف كاميرا ثابتة مقاوم للانفجار", "Titanium Marine PTZ Camera Housing": "غلاف كاميرا PTZ بحري من التيتانيوم", "Explosion-Proof Pan-Tilt Camera Housing": "غلاف كاميرا بان/إمالة مقاوم للانفجار", "Explosion-Proof LED Floodlight": "كشاف LED مقاوم للانفجار", "Explosion-Proof LED Luminaire": "مصباح LED مقاوم للانفجار", "Explosion-Proof Junction Box": "صندوق توصيل مقاوم للانفجار", "Explosion-Proof Cable Gland": "مُدخل كبل مقاوم للانفجار" },
    es: { "Explosion-Proof PTZ Camera Housing": "Carcasa PTZ antideflagrante", "Marine-Grade PTZ Camera Enclosure": "Carcasa PTZ marina", "Explosion-Proof Fixed Camera Housing": "Carcasa fija antideflagrante", "Titanium Marine PTZ Camera Housing": "Carcasa PTZ marina de titanio", "Explosion-Proof Pan-Tilt Camera Housing": "Carcasa de cámara pan-tilt antideflagrante", "Explosion-Proof LED Floodlight": "Proyector LED antideflagrante", "Explosion-Proof LED Luminaire": "Luminaria LED antideflagrante", "Explosion-Proof Junction Box": "Caja de conexiones antideflagrante", "Explosion-Proof Cable Gland": "Prensaestopas antideflagrante" },
    ru: { "Explosion-Proof PTZ Camera Housing": "Взрывозащищённый корпус PTZ-камеры", "Marine-Grade PTZ Camera Enclosure": "Морской корпус PTZ-камеры", "Explosion-Proof Fixed Camera Housing": "Взрывозащищённый корпус фиксированной камеры", "Titanium Marine PTZ Camera Housing": "Титановый морской корпус PTZ-камеры", "Explosion-Proof Pan-Tilt Camera Housing": "Взрывозащищённый корпус поворотной камеры", "Explosion-Proof LED Floodlight": "Взрывозащищённый LED-прожектор", "Explosion-Proof LED Luminaire": "Взрывозащищённый LED-светильник", "Explosion-Proof Junction Box": "Взрывозащищённая соединительная коробка", "Explosion-Proof Cable Gland": "Взрывозащищённый кабельный ввод" },
  };
  return productsEn.map((product) => {
    const override = overrides[product.id] ?? {};
    const merged = {
      ...product,
      ...override,
      ...(override.comparison
        ? { comparison: { ...product.comparison, ...override.comparison } }
        : {}),
    };
    if (locale === "en") {
      return { ...merged, isAtExCertified: !/^N\/A/.test(merged.exProofRating) } as MergedProduct;
    }

    const tech = productTech[locale];
    // Whole-string lookup only. Anything not registered stays as the English
    // source rather than being half-translated, so a missing entry is visible
    // in review instead of shipping as a mixed-language sentence.
    const t = (map: Record<string, string>, value: string) => map[value] ?? value;

    const localized = {
      ...merged,
      material: t(tech.material, merged.material),
      materialGrade: t(tech.materialGrade, merged.materialGrade),
      finish: t(tech.finish, merged.finish),
      weight: t(tech.weight, merged.weight),
      exProofRating: t(tech.exProofRating, merged.exProofRating),
      ipRating: t(tech.ipRating, merged.ipRating),
      internalDimensions: Object.fromEntries(
        Object.entries(merged.internalDimensions).map(([k, v]) => [k, t(tech.dimensions, v)])
      ),
      externalDimensions: Object.fromEntries(
        Object.entries(merged.externalDimensions).map(([k, v]) => [k, t(tech.dimensions, v)])
      ),
      compatibility: merged.compatibility.map((c) => t(tech.compatibility, c)),
    };
    return {
      ...localized,
      categoryName: categoryNames[locale]?.[merged.categoryName] ?? localized.categoryName,
      category_keyword: keywords[locale]?.[merged.category_keyword] ?? localized.category_keyword,
      // Locale-neutral flag so callers can test certification without
      // comparing against a translated string.
      isAtExCertified: !/^N\/A/.test(merged.exProofRating),
    } as MergedProduct;
  });
}

function mergeLocalizedRecords<T extends { id: string }>(source: T[], overrides: Partial<T>[]) {
  const byId = new Map(overrides.map((item) => [item.id, item]));
  return source.map((item) => ({ ...item, ...(byId.get(item.id) ?? {}) }));
}

function mergeCertifications(locale: string): MergedCertification[] {
  const overrides =
    locale === "ar" ? certificationsAr : locale === "es" ? certificationsEs : locale === "ru" ? certificationsRu : [];
  const merged = mergeLocalizedRecords(certificationsEn, overrides);
  if (locale === "en") return merged as MergedCertification[];
  const tech = certTech[locale];
  const t = (map: Record<string, string>, value: string) => map[value] ?? value;
  return merged.map((cert) => ({
    ...cert,
    fullName: t(tech.fullName, cert.fullName),
    technicalDetailLabels: cert.technicalDetails
      ? Object.fromEntries(
          Object.keys(cert.technicalDetails).map((k) => [k, certLabels[locale]?.[k] ?? k])
        )
      : undefined,
    technicalDetails: cert.technicalDetails
      ? Object.fromEntries(
          Object.entries(cert.technicalDetails).map(([k, v]) => [k, t(tech.technicalDetails, v)])
        )
      : cert.technicalDetails,
    // The marking itself is a regulatory string; only its label line changes.
    markingExample: cert.markingExample
      ? cert.markingExample
          .split("\n")
          .map((line) => t(tech.markingExample, line))
          .join("\n")
      : cert.markingExample,
  })) as MergedCertification[];
}

export function getLocalizedData(locale: string) {
  return {
    products: mergeProducts(locale),
    solutions: mergeLocalizedRecords(solutionsEn, locale === "ar" ? solutionsAr : locale === "es" ? solutionsEs : locale === "ru" ? solutionsRu : []),
    faqs: locale === "ar" ? faqsAr : locale === "es" ? faqsEs : locale === "ru" ? faqsRu : faqsEn,
    certifications: mergeCertifications(locale),
  };
}
