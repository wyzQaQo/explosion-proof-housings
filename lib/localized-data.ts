import productsEn from "@/data/products.json";
import solutionsEn from "@/data/solutions.json";
import faqsEn from "@/data/faqs.json";
import certificationsEn from "@/data/certifications.json";
import faqsDe from "@/data/locales/de/faqs.json";
import faqsAr from "@/data/locales/ar/faqs.json";
import faqsEs from "@/data/locales/es/faqs.json";
import faqsRu from "@/data/locales/ru/faqs.json";
import certificationsDe from "@/data/locales/de/certifications.json";
import certificationsAr from "@/data/locales/ar/certifications.json";
import certificationsEs from "@/data/locales/es/certifications.json";
import certificationsRu from "@/data/locales/ru/certifications.json";
import solutionsDe from "@/data/locales/de/solutions.json";
import solutionsAr from "@/data/locales/ar/solutions.json";
import solutionsEs from "@/data/locales/es/solutions.json";
import solutionsRu from "@/data/locales/ru/solutions.json";
import productsDe from "@/data/locales/de/products-overrides.json";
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
import productTechDe from "@/data/locales/de/product-tech.json";
import productTechAr from "@/data/locales/ar/product-tech.json";
import productTechEs from "@/data/locales/es/product-tech.json";
import productTechRu from "@/data/locales/ru/product-tech.json";
import certTechDe from "@/data/locales/de/certification-tech.json";
import certTechAr from "@/data/locales/ar/certification-tech.json";
import certTechEs from "@/data/locales/es/certification-tech.json";
import certTechRu from "@/data/locales/ru/certification-tech.json";
import certLabelsDe from "@/data/locales/de/certification-labels.json";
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
  de: certLabelsDe,
  ar: certLabelsAr,
  es: certLabelsEs,
  ru: certLabelsRu,
};

const productOverrides: Record<string, LocaleOverride> = {
  de: productsDe as LocaleOverride,
  ar: { ...productsAr, ...productsAr2, ...productsAr3, ...productsAr4, ...productsAr5, ...productsAr6 },
  es: { ...productsEs, ...productsEs2, ...productsEs3, ...productsEs4, ...productsEs5, ...productsEs6 },
  ru: { ...productsRu, ...productsRu2, ...productsRu3, ...productsRu4, ...productsRu5, ...productsRu6 },
};

const productTech: Record<string, ProductTech> = {
  de: productTechDe as ProductTech,
  ar: productTechAr as ProductTech,
  es: productTechEs as ProductTech,
  ru: productTechRu as ProductTech,
};

const certTech: Record<string, CertTech> = {
  de: certTechDe as CertTech,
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
    de: {
      "Dual-Spectrum Thermal": "Dual-Spektrum Wärmebild",
      "Explosion-Proof": "Explosionsgeschützt",
      "Marine-Grade": "Marine-Gehäuse",
      "Camera Accessories": "Montagezubehör",
    },
    ar: {
      "Dual-Spectrum Thermal": "حراري مزدوج الطيف",
      "Explosion-Proof": "مقاوم للانفجار",
      "Marine-Grade": "بحري",
      "Camera Accessories": "ملحقات التثبيت",
    },
    es: {
      "Dual-Spectrum Thermal": "Térmica doble espectro",
      "Explosion-Proof": "Antideflagrante",
      "Marine-Grade": "Grado Marino",
      "Camera Accessories": "Accesorios de montaje",
    },
    ru: {
      "Dual-Spectrum Thermal": "Двухспектральная тепловизия",
      "Explosion-Proof": "Взрывозащищённое исполнение",
      "Marine-Grade": "Морское исполнение",
      "Camera Accessories": "Монтажные кронштейны",
    },
  };
  const keywords: Record<string, Record<string, string>> = {
    de: {
      "Dual-Spectrum Thermal Explosion-Proof PTZ Housing": "Dual-Spektrum Wärmebild Ex-d-PTZ-Kameragehäuse",
      "Fixed Dual-Spectrum Thermal Explosion-Proof Housing": "Kompaktes Dual-Spektrum Wärmebild Ex-d-Gehäuse",
      "Offshore Dual-Spectrum Thermal Explosion-Proof PTZ Housing": "Offshore Dual-Spektrum Wärmebild Ex-d-Schwenk-Neige-Gehäuse",
      "Explosion-Proof PTZ Camera Housing": "Explosionsgeschütztes PTZ-Kameragehäuse",
      "Marine-Grade PTZ Camera Enclosure": "Marine-PTZ-Kameragehäuse",
      "Explosion-Proof Fixed Camera Housing": "Explosionsgeschütztes Festkameragehäuse",
      "Titanium Marine PTZ Camera Housing": "Titan-Marine-PTZ-Kameragehäuse",
      "Explosion-Proof Pan-Tilt Camera Housing": "Explosionsgeschütztes Schwenk-Neige-Gehäuse",
    },
    ar: {
      "Dual-Spectrum Thermal Explosion-Proof PTZ Housing": "غلاف PTZ حراري مزدوج الطيف مقاوم للانفجار",
      "Fixed Dual-Spectrum Thermal Explosion-Proof Housing": "غلاف ثابت حراري مزدوج الطيف مقاوم للانفجار",
      "Offshore Dual-Spectrum Thermal Explosion-Proof PTZ Housing": "غلاف بان/إمالة بحري حراري مزدوج الطيف مقاوم للانفجار",
      "Explosion-Proof PTZ Camera Housing": "غلاف كاميرا PTZ مقاوم للانفجار",
      "Marine-Grade PTZ Camera Enclosure": "غلاف كاميرا PTZ بحري",
      "Explosion-Proof Fixed Camera Housing": "غلاف كاميرا ثابتة مقاوم للانفجار",
      "Titanium Marine PTZ Camera Housing": "غلاف كاميرا PTZ بحري من التيتانيوم",
      "Explosion-Proof Pan-Tilt Camera Housing": "غلاف كاميرا بان/إمالة مقاوم للانفجار",
    },
    es: {
      "Dual-Spectrum Thermal Explosion-Proof PTZ Housing": "Carcasa PTZ térmica doble espectro antideflagrante",
      "Fixed Dual-Spectrum Thermal Explosion-Proof Housing": "Carcasa fija térmica doble espectro antideflagrante",
      "Offshore Dual-Spectrum Thermal Explosion-Proof PTZ Housing": "Carcasa pan-tilt offshore térmica doble espectro antideflagrante",
      "Explosion-Proof PTZ Camera Housing": "Carcasa PTZ antideflagrante",
      "Marine-Grade PTZ Camera Enclosure": "Carcasa PTZ marina",
      "Explosion-Proof Fixed Camera Housing": "Carcasa fija antideflagrante",
      "Titanium Marine PTZ Camera Housing": "Carcasa PTZ marina de titanio",
      "Explosion-Proof Pan-Tilt Camera Housing": "Carcasa de cámara pan-tilt antideflagrante",
    },
    ru: {
      "Dual-Spectrum Thermal Explosion-Proof PTZ Housing": "Двухспектральный тепловизионный взрывозащищённый PTZ-корпус",
      "Fixed Dual-Spectrum Thermal Explosion-Proof Housing": "Фиксированный двухспектральный тепловизионный взрывозащищённый корпус",
      "Offshore Dual-Spectrum Thermal Explosion-Proof PTZ Housing": "Морской двухспектральный тепловизионный взрывозащищённый поворотный корпус",
      "Explosion-Proof PTZ Camera Housing": "Взрывозащищённый корпус PTZ-камеры",
      "Marine-Grade PTZ Camera Enclosure": "Морской корпус PTZ-камеры",
      "Explosion-Proof Fixed Camera Housing": "Взрывозащищённый корпус фиксированной камеры",
      "Titanium Marine PTZ Camera Housing": "Титановый морской корпус PTZ-камеры",
      "Explosion-Proof Pan-Tilt Camera Housing": "Взрывозащищённый корпус поворотной камеры",
    },
  };

  return productsEn.map((product) => {
    const override = overrides[product.id] ?? {};
    const merged = {
      ...product,
      ...override,
      ...(override.comparison
        ? { comparison: { ...product.comparison, ...(override.comparison as Record<string, unknown>) } }
        : {}),
    };
    const isAtExCertified =
      !/^N\/A/i.test(product.exProofRating) &&
      !/pending/i.test(product.exProofRating) &&
      !/not applicable/i.test(product.exProofRating);

    if (locale === "en" || !productTech[locale]) {
      return { ...merged, isAtExCertified } as MergedProduct;
    }

    const tech = productTech[locale];
    const t = (map: Record<string, string> | undefined, value: string) => map?.[value] ?? value;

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
      categoryName: categoryNames[locale]?.[product.categoryName] ?? localized.categoryName,
      category_keyword:
        (override.category_keyword as string | undefined) ??
        keywords[locale]?.[product.category_keyword] ??
        localized.category_keyword,
      isAtExCertified,
    } as MergedProduct;
  });
}

function mergeLocalizedRecords<T extends { id: string }>(source: T[], overrides: Partial<T>[]) {
  const byId = new Map(overrides.map((item) => [item.id, item]));
  return source.map((item) => ({ ...item, ...(byId.get(item.id) ?? {}) }));
}

function mergeCertifications(locale: string): MergedCertification[] {
  const overrides =
    locale === "de"
      ? certificationsDe
      : locale === "ar"
        ? certificationsAr
        : locale === "es"
          ? certificationsEs
          : locale === "ru"
            ? certificationsRu
            : [];
  const merged = mergeLocalizedRecords(certificationsEn, overrides);
  if (locale === "en" || !certTech[locale]) return merged as MergedCertification[];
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
    markingExample: cert.markingExample
      ? cert.markingExample
          .split("\n")
          .map((line) => t(tech.markingExample, line))
          .join("\n")
      : cert.markingExample,
  })) as MergedCertification[];
}

export function getLocalizedData(locale: string) {
  const solutionOverrides =
    locale === "de"
      ? solutionsDe
      : locale === "ar"
        ? solutionsAr
        : locale === "es"
          ? solutionsEs
          : locale === "ru"
            ? solutionsRu
            : [];
  const faqData =
    locale === "de"
      ? faqsDe
      : locale === "ar"
        ? faqsAr
        : locale === "es"
          ? faqsEs
          : locale === "ru"
            ? faqsRu
            : faqsEn;
  return {
    products: mergeProducts(locale),
    solutions: mergeLocalizedRecords(solutionsEn, solutionOverrides),
    faqs: faqData,
    certifications: mergeCertifications(locale),
  };
}
