import { siteConfig, companyInfo } from "@/config/site";

// ==================== Organization Schema ====================
export function OrganizationSchema({ locale = "en" }: { locale?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: companyInfo.name,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: `${siteConfig.url}/logo.png`,
    foundingDate: companyInfo.founded,
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: parseInt(companyInfo.employees) || 200,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: companyInfo.phone,
      email: companyInfo.email,
      contactType: "sales",
     availableLanguage: ["English", "Arabic", "Spanish", "Russian", "Chinese"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: companyInfo.address.split(",")[0],
      addressLocality: "Shenzhen",
      addressRegion: "Guangdong",
      postalCode: "518103",
      addressCountry: "CN",
    },
    sameAs: [
      siteConfig.url,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ==================== WebSite Schema with SearchBox ====================
export function WebSiteSchema({ locale = "en" }: { locale?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
     inLanguage: locale,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/products?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ==================== BreadcrumbList Schema ====================
interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbListSchema({ items }: { items: BreadcrumbItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ==================== FAQPage Schema ====================
interface FAQItem {
  question: string;
  answer: string;
}

export function FAQPageSchema({ faqs }: { faqs: FAQItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ==================== Product Schema ====================
/**
 * Product schema tuned for answer-engine extraction.
 *
 * Beyond the merchant basics (name/image/offers) this emits the fields AI
 * systems actually read when answering "what is X" and "X vs Y" queries:
 *   - `description` is the answer_lead, so the structured description and the
 *     visible lead paragraph under the H1 say exactly the same thing.
 *   - `additionalProperty` carries every spec row as a PropertyValue, giving
 *     the Core Parameters table a machine-readable twin.
 *   - `material`, `audience` and `keywords` widen entity matching; `url` and
 *     `sku` tie the entity back to the page and the part number.
 */
interface ProductSchemaData {
  id?: string;
  name: string;
  slug: string;
  description: string;
  answer_lead?: string;
  price: number;
  category: string;
  categoryName?: string;
  material: string;
  materialGrade?: string;
  exProofRating: string;
  ipRating: string;
  tempRange?: string;
  weight?: string;
  finish?: string;
  certifications: string[];
  internalDimensions?: Record<string, string>;
  externalDimensions?: Record<string, string>;
  applications?: string[];
  images?: string[];
}

/** Internal/external dimension keys, in the order the page renders them. */
const DIMENSION_LABELS: Record<string, string> = {
  usableLength: "Usable Internal Length",
  usableDiameter: "Usable Internal Diameter",
  maxCameraSize: "Max Camera Dimensions",
  windowThickness: "Window Thickness",
  totalLength: "Total Length (External)",
  bodyDiameter: "Body Diameter (External)",
  sunshieldWidth: "Sunshield Width",
};

/**
 * Image list for the Product entity. No product photography is committed to
 * the repo yet, so this falls back to the site OG image rather than inventing
 * per-product paths that would 404 in rich results.
 */
function productImages(product: ProductSchemaData): string[] {
  if (product.images && product.images.length > 0) {
    return product.images.map((img) =>
      img.startsWith("http") ? img : `${siteConfig.url}${img}`
    );
  }
  return [siteConfig.ogImage];
}

function specProperties(product: ProductSchemaData) {
  const properties: { "@type": string; name: string; value: string }[] = [];

  const push = (name: string, value?: string) => {
    if (value) properties.push({ "@type": "PropertyValue", name, value });
  };

  push("Material", product.material);
  push("Material Grade", product.materialGrade);
  push("Explosion Proof Rating", product.exProofRating);
  push("IP Rating", product.ipRating);
  push("Operating Temperature", product.tempRange);
  push("Net Weight", product.weight);
  push("Surface Finish", product.finish);

  for (const [key, value] of Object.entries(product.internalDimensions ?? {})) {
    push(DIMENSION_LABELS[key] ?? key, value);
  }
  for (const [key, value] of Object.entries(product.externalDimensions ?? {})) {
    push(DIMENSION_LABELS[key] ?? key, value);
  }
  for (const cert of product.certifications) {
    push("Certification", cert);
  }

  return properties;
}

export function generateProductSchema(product: ProductSchemaData, locale = "en") {
  const url = `${siteConfig.url}/${locale}/products/${product.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}/#product`,
    name: product.name,
    description: product.answer_lead ?? product.description,
    category: product.categoryName ?? product.category,
    url,
    sku: product.id ?? product.slug,
    material: product.material,
    keywords: [
      product.name,
      product.categoryName ?? product.category,
      product.material,
      product.exProofRating,
      product.ipRating,
      ...(product.applications ?? []),
      ...product.certifications,
    ].join(", "),
    image: productImages(product),
    brand: {
      "@type": "Brand",
      name: siteConfig.shortName,
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "EPC contractors, oil and gas operators, and hazardous area specifiers",
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url,
      seller: {
        "@id": `${siteConfig.url}/#organization`,
      },
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        minValue: 1,
        unitText: "unit",
      },
      priceValidUntil: new Date(
        new Date().setFullYear(new Date().getFullYear() + 1)
      )
        .toISOString()
        .split("T")[0],
    },
    additionalProperty: specProperties(product),
    manufacturer: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function ProductSchema({ product, locale = "en" }: { product: ProductSchemaData; locale?: string }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
         __html: JSON.stringify(generateProductSchema(product, locale)),
      }}
    />
  );
}

// ==================== Product FAQ Schema ====================
interface ProductFAQData extends ProductSchemaData {
  use_cases?: { scenario: string; detail: string }[];
  comparison?: {
    ours_label: string;
    alternative_label: string;
    rows: { dimension: string; ours: string; alternative: string }[];
  };
}

/**
 * FAQPage built from the product's own visible blocks.
 *
 * Google's structured-data policy requires the marked-up answer to be present
 * on the page, so every question below is derived from copy that is rendered:
 * the answer lead, the "Where It Is Used" list, and the "Comparison" table.
 * Questions are only emitted when their source block exists.
 *
 * `extraFaqs` carries the generic FAQ items that are also rendered on the
 * page, so the product page emits exactly one FAQPage instead of two
 * competing ones.
 */
export function generateProductFAQSchema(
   product: ProductFAQData,
   extraFaqs: FAQItem[] = [],
   locale = "en"
) {
  const questions: {
    "@type": string;
    name: string;
    acceptedAnswer: { "@type": string; text: string };
  }[] = [];

  const ask = (name: string, text: string) => {
    if (!text) return;
    questions.push({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    });
  };

  if (product.answer_lead) {
    ask(`What is the ${product.name}?`, product.answer_lead);
  }

  const useCases = product.use_cases ?? [];
  if (useCases.length > 0) {
    ask(
      `Where is the ${product.name} used?`,
      useCases.map((uc) => `${uc.scenario}: ${uc.detail}`).join(" ")
    );
  }

  const rows = product.comparison?.rows ?? [];
  // Pick the two comparison rows that answer the questions buyers actually ask
  // before shortlisting: is it certified, and how well is it sealed.
  const approvalRow = rows.find((row) =>
    /approval|certif/i.test(row.dimension)
  );
  if (approvalRow) {
    ask(
      `What hazardous area certification does the ${product.name} hold?`,
      approvalRow.ours
    );
  }

  const ingressRow = rows.find((row) => /ingress/i.test(row.dimension));
  if (ingressRow) {
    ask(`What is the IP rating of the ${product.name}?`, ingressRow.ours);
  }

  for (const faq of extraFaqs) {
    ask(faq.question, faq.answer);
  }

  if (questions.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
     "@id": `${siteConfig.url}/${locale}/products/${product.slug}/#faq`,
    mainEntity: questions,
  };
}

export function ProductFAQSchema({
  product,
  extraFaqs = [],
  locale = "en",
}: {
  product: ProductFAQData;
  extraFaqs?: FAQItem[];
  locale?: string;
}) {
  const data = generateProductFAQSchema(product, extraFaqs, locale);
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ==================== ItemList Schema for Product Listing ====================
export function ItemListSchema({
  items,
}: {
  items: { name: string; slug: string; description: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: item.name,
        description: item.description,
        url: `${siteConfig.url}/products/${item.slug}`,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}


// ==================== ImageObject Schema ====================
/** One ImageObject per real product photo so image search can read the asset metadata. */
export function ImageObjectSchema({ images }: { images: { url: string; caption: string }[] }) {
  const abs = (url: string) => (url.startsWith("http") ? url : `${siteConfig.url}${url}`);
  const data = {
    "@context": "https://schema.org",
    "@graph": images.map((img) => ({
      "@type": "ImageObject",
      contentUrl: abs(img.url),
      url: abs(img.url),
      name: img.caption,
      caption: img.caption,
      encodingFormat: "image/webp",
      width: 800,
      height: 800,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
