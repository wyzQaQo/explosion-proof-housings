"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import {
  Shield,
  HardDrive,
  ChevronRight,
  Ruler,
  Layers,
  CheckCircle2,
  Thermometer,
  Weight,
  Wrench,
  MapPin,
  Scale,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-animations";
import { SpotlightCard } from "@/components/animations/spotlight-card";
import { CADUploadDrawer } from "@/components/cad-upload-drawer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import products from "@/data/products.json";
import faqs from "@/data/faqs.json";
import {
  ProductSchema,
  ProductFAQSchema,
  BreadcrumbListSchema,
} from "@/components/structured-data";
import {
  GeoAnswerLead,
  GeoSpecTable,
  GeoUseCases,
  GeoComparison,
} from "@/components/geo/GeoBlocks";
import { SEOInternalLinks } from "@/components/seo-internal-links";
import { siteConfig } from "@/config/site";
import { getCopy, getFaqs } from "@/lib/localized-content";
import { getLocalizedData } from "@/lib/localized-data";

export function ProductDetailContent({ slug, locale = "en" }: { slug: string; locale?: string }) {
  const [cadDrawerOpen, setCadDrawerOpen] = useState(false);
  const localizedData = getLocalizedData(locale);
  const product = localizedData.products.find((p) => p.slug === slug);
  const copy = getCopy(locale);
  const localizedFaqs = getFaqs(locale, "products", localizedData.faqs.products);
  if (!product) {
    notFound();
  }
  // The merged layer already carries a translated category keyword per product,
  // so the H1 reuses it instead of a generic per-locale noun phrase that would
  // drop the product's own category (marine, titanium, pan-tilt, ...).
  const housingLabel = product.id === "marinecorr-titanium"
    ? locale === "ar"
      ? "غلاف كاميرا من التيتانيوم المقاوم للتآكل"
      : locale === "es"
        ? "Carcasa de cámara de titanio resistente a la corrosión"
        : locale === "ru"
          ? "Корпус камеры из титанового сплава, устойчивый к коррозии"
          : "Titanium Corrosion-Resistant Camera Housing"
    : product.category_keyword;

  // Sibling products: same category first, then anything else to fill 3 slots.
  const siblings = [
    ...localizedData.products.filter(
      (p) => p.id !== product.id && p.category === product.category
    ),
    ...localizedData.products.filter(
      (p) => p.id !== product.id && p.category !== product.category
    ),
  ].slice(0, 3);

  const categoryHref = `/products?cat=${product.category}`;
  const dimensionLabels = locale === "ar"
    ? { title: "مصفوفة المساحة الداخلية القابلة للاستخدام", intro: "الأبعاد الحرجة للتحقق من توافق الكاميرا", parameter: "المعلمة", dimension: "البعد", notes: "ملاحظات", length: "الطول الداخلي القابل للاستخدام", diameter: "القطر الداخلي القابل للاستخدام", max: "أقصى أبعاد الكاميرا", window: "سماكة النافذة", total: "الطول الكلي الخارجي", body: "قطر الهيكل الخارجي", sunshield: "عرض حاجب الشمس", weight: "الوزن الصافي", between: "بين النافذة الأمامية ولوحة مداخل الكبل", bore: "الفتحة الصافية لجسم الكاميرا", maxNote: "الطول × العرض × الارتفاع", glass: "زجاج بصري مقسّى", including: "يشمل حاجب الشمس", main: "هيكل الغلاف الرئيسي", maximum: "العرض الأقصى" }
    : locale === "es"
      ? { title: "Matriz del espacio interno útil", intro: "Dimensiones críticas para verificar la compatibilidad de la cámara", parameter: "Parámetro", dimension: "Dimensión", notes: "Notas", length: "Longitud interna útil", diameter: "Diámetro interno útil", max: "Dimensiones máximas de cámara", window: "Espesor de ventana", total: "Longitud total externa", body: "Diámetro externo del cuerpo", sunshield: "Anchura del parasol", weight: "Peso neto", between: "Entre la ventana frontal y la placa de prensaestopas", bore: "Taladro libre para el cuerpo de la cámara", maxNote: "L × An × Al", glass: "Vidrio óptico templado", including: "Incluido el parasol", main: "Cuerpo principal de la carcasa", maximum: "Anchura máxima" }
      : locale === "ru"
        ? { title: "Матрица полезного внутреннего пространства", intro: "Критические размеры для проверки совместимости камеры", parameter: "Параметр", dimension: "Размер", notes: "Примечания", length: "Полезная внутренняя длина", diameter: "Полезный внутренний диаметр", max: "Максимальные размеры камеры", window: "Толщина окна", total: "Общая внешняя длина", body: "Внешний диаметр корпуса", sunshield: "Ширина солнцезащитного экрана", weight: "Масса нетто", between: "Между передним окном и панелью кабельного ввода", bore: "Свободный проход для корпуса камеры", maxNote: "Д × Ш × В", glass: "Закалённое оптическое стекло", including: "С учётом солнцезащитного экрана", main: "Основной корпус", maximum: "Максимальная ширина" }
        : { title: "INTERNAL USABLE SPACE MATRIX", intro: "Critical dimensions for camera compatibility verification", parameter: "PARAMETER", dimension: "DIMENSION", notes: "NOTES", length: "Usable Internal Length", diameter: "Usable Internal Diameter", max: "Max Camera Dimensions", window: "Window Thickness", total: "Total Length (External)", body: "Body Diameter (External)", sunshield: "Sunshield Width", weight: "Net Weight", between: "Between front window and rear gland plate", bore: "Clear bore for camera body", maxNote: "L × W × H", glass: "Tempered optical-grade glass", including: "Including sunshield", main: "Main housing body", maximum: "Maximum width" };

  // Core Parameters table — every spec row, in the order a specifier reads it.
  const specRows = [
    { label: copy.ui.material, value: product.material },
    { label: copy.ui.exRating, value: product.exProofRating },
    { label: copy.ui.ipRating, value: product.ipRating },
    { label: copy.ui.tempRange, value: product.tempRange },
    { label: dimensionLabels.weight, value: product.weight },
    { label: copy.ui.surfaceFinish, value: product.finish },
    {
      label: dimensionLabels.length,
      value: product.internalDimensions.usableLength,
    },
    {
      label: dimensionLabels.diameter,
      value: product.internalDimensions.usableDiameter,
    },
    {
      label: dimensionLabels.max,
      value: product.internalDimensions.maxCameraSize,
    },
    {
      label: dimensionLabels.window,
      value: product.internalDimensions.windowThickness,
    },
    {
      label: dimensionLabels.total,
      value: product.externalDimensions.totalLength,
    },
    {
      label: dimensionLabels.body,
      value: product.externalDimensions.bodyDiameter,
    },
    {
      label: dimensionLabels.sunshield,
      value: product.externalDimensions.sunshieldWidth,
    },
    { label: "Certifications", value: product.certifications.join(" · ") },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="border-b border-white/[0.06] bg-zinc-950 pt-32 pb-12">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 font-mono text-[10px] text-zinc-600">
            <Link href="/" className="hover:text-zinc-400">{copy.ui.home.toUpperCase()}</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/products" className="hover:text-zinc-400">{copy.ui.products.toUpperCase()}</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-amber-500">{product.name}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Product Image */}
            <ScrollReveal>
              {product.image ? (
                <div className="flex h-80 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-white lg:h-[500px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.imageAlt || `${product.name} explosion-proof camera housing`}
                    title={product.imageTitle || product.name}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={800}
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex h-80 items-center justify-center rounded-xl border border-white/[0.06] bg-metal-card lg:h-[500px]">
                  <div className="text-center">
                    <Shield className="mx-auto h-20 w-20 text-zinc-700" />
                    <p className="mt-4 font-mono text-xs text-zinc-600">
                      {product.material}
                    </p>
                  </div>
                </div>
              )}
            </ScrollReveal>

            {/* Product Info */}
            <ScrollReveal direction="right">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <Badge variant="spec">{product.categoryName}</Badge>
                  {product.isAtExCertified && (
                    <Badge variant="cert">{copy.ui.atExCertified}</Badge>
                  )}
                </div>

                {/* H1 carries the model number and the core category noun phrase
                    so the page can be matched to "explosion-proof PTZ camera
                    housing" style queries without reading further. */}
                <h1 className="font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                  {product.name} {housingLabel}
                </h1>

                {/* Answer-first lead: the conclusion sentence an AI engine quotes. */}
                <div className="mt-5">
                  <GeoAnswerLead>{product.answer_lead}</GeoAnswerLead>
                </div>

                <div className="mt-6 font-mono text-3xl font-bold text-amber-500">
                  ${product.price.toLocaleString()}
                    <span className="ml-2 font-mono text-xs font-normal text-zinc-600">
                    {copy.ui.usdUnit}
                  </span>
                </div>

                <p className="mt-4 font-mono text-xs leading-relaxed text-zinc-400">
                  {product.description}
                </p>

                {/* Critical Specs Grid */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-3">
                     <span className="font-mono text-[9px] font-semibold tracking-wider text-zinc-500">{copy.ui.parameters} · {copy.ui.material}</span>
                    <p className="mt-1 font-mono text-xs font-bold text-zinc-200">
                      {product.materialGrade}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-3">
                     <span className="font-mono text-[9px] font-semibold tracking-wider text-zinc-500">{copy.ui.exRating}</span>
                    <p className="mt-1 font-mono text-[10px] font-bold leading-tight text-amber-500">
                    {product.exProofRating}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-3">
                     <span className="font-mono text-[9px] font-semibold tracking-wider text-zinc-500">{copy.ui.ipRating}</span>
                    <p className="mt-1 font-mono text-xs font-bold text-zinc-200">
                      {product.ipRating}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-3">
                     <span className="font-mono text-[9px] font-semibold tracking-wider text-zinc-500">{copy.ui.tempRange}</span>
                    <p className="mt-1 font-mono text-[10px] font-bold text-zinc-200">
                      {product.tempRange}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    className="gap-2"
                    onClick={() => setCadDrawerOpen(true)}
                  >
                    <HardDrive className="h-4 w-4" />
                    {copy.ui.requestCad}
                  </Button>
                  <Button size="lg" variant="outline" className="gap-2">
                    <Shield className="h-4 w-4" />
                    {copy.ui.datasheet}
                  </Button>
                </div>

                <p className="mt-3 font-mono text-[10px] text-zinc-600">
                  {copy.ui.volumePricing}
                </p>

                {/* Category hub link, distinct from the sibling links further down. */}
                <Link
                  href={categoryHref}
                  className="group mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-amber-500 hover:text-amber-400"
                >
                  {copy.ui.browseCategory} {product.categoryName.toUpperCase()}
                  <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          GEO module 1 — Where It Is Used
          Rendered as <ul>/<li> so each scenario is independently
          retrievable by a passage-based answer engine.
          ================================================================ */}
      <section className="py-16" aria-labelledby="geo-use-cases">
        <div className="container">
          <ScrollReveal>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/10 bg-amber-500/[0.03]">
                <MapPin className="h-5 w-5 text-amber-500/80" />
              </div>
                <h2
                id="geo-use-cases"
                className="font-sans text-2xl font-bold tracking-tight text-zinc-100"
              >
                {copy.ui.where}
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <GeoUseCases items={product.use_cases} />
          </ScrollReveal>

          <ScrollReveal>
            <div className="mt-8">
              <h3 className="mb-3 font-mono text-[10px] font-semibold tracking-wider text-zinc-500">
                {copy.ui.environments}
              </h3>
              <ul className="flex flex-wrap gap-3">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="inline-flex items-center rounded-full border border-white/[0.06] bg-white/[0.01] px-4 py-2 font-mono text-[10px] text-zinc-400"
                  >
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================
          GEO module 2 — Core Parameters
          A real <table>: rows survive extraction as structured pairs,
          unlike the div grid it replaced.
          ================================================================ */}
      <section
        className="border-t border-white/[0.06] py-16"
        aria-labelledby="geo-specs"
      >
        <div className="container">
          <ScrollReveal>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/10 bg-amber-500/[0.03]">
                <Ruler className="h-5 w-5 text-amber-500/80" />
              </div>
              <h2
                id="geo-specs"
                className="font-sans text-2xl font-bold tracking-tight text-zinc-100"
              >
                {copy.ui.parameters}
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <SpotlightCard className="p-6">
              <div className="overflow-x-auto">
                <GeoSpecTable
                  caption={
                    locale === "ar"
                      ? `المواصفات الفنية لـ ${product.name} ${product.category_keyword}`
                      : locale === "es"
                        ? `Especificaciones técnicas de ${product.name} ${product.category_keyword}`
                        : locale === "ru"
                          ? `Технические характеристики ${product.name} ${product.category_keyword}`
                          : `Technical specifications for the ${product.name} ${product.category_keyword}`
                  }
                  rows={specRows}
                />
              </div>
            </SpotlightCard>
          </ScrollReveal>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Dimension Matrix */}
            <ScrollReveal className="lg:col-span-2">
              <SpotlightCard className="p-6">
                <div className="mb-6">
                  <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100">
                     {dimensionLabels.title}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] text-zinc-500">
                     {dimensionLabels.intro}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/[0.06]">
                        <th className="pb-3 pr-4 font-mono text-[10px] font-semibold tracking-wider text-zinc-500">
                           {dimensionLabels.parameter}
                        </th>
                        <th className="pb-3 pr-4 font-mono text-[10px] font-semibold tracking-wider text-zinc-500">
                           {dimensionLabels.dimension}
                        </th>
                        <th className="pb-3 font-mono text-[10px] font-semibold tracking-wider text-zinc-500">
                           {dimensionLabels.notes}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                           label: dimensionLabels.length,
                          value: product.internalDimensions.usableLength,
                           note: dimensionLabels.between,
                        },
                        {
                           label: dimensionLabels.diameter,
                          value: product.internalDimensions.usableDiameter,
                           note: dimensionLabels.bore,
                        },
                        {
                           label: dimensionLabels.max,
                          value: product.internalDimensions.maxCameraSize,
                           note: dimensionLabels.maxNote,
                        },
                        {
                           label: dimensionLabels.window,
                          value: product.internalDimensions.windowThickness,
                           note: dimensionLabels.glass,
                        },
                        {
                           label: dimensionLabels.total,
                          value: product.externalDimensions.totalLength,
                           note: dimensionLabels.including,
                        },
                        {
                           label: dimensionLabels.body,
                          value: product.externalDimensions.bodyDiameter,
                           note: dimensionLabels.main,
                        },
                        {
                           label: dimensionLabels.sunshield,
                          value: product.externalDimensions.sunshieldWidth,
                           note: dimensionLabels.maximum,
                        },
                        {
                           label: dimensionLabels.weight,
                          value: product.weight,
                          note: product.finish,
                        },
                      ].map((row) => (
                        <tr
                          key={row.label}
                          className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.01]"
                        >
                          <td className="py-3 pr-4 font-mono text-[11px] font-semibold text-zinc-300">
                            {row.label}
                          </td>
                          <td className="py-3 pr-4 font-mono text-[11px] text-amber-500">
                            {row.value}
                          </td>
                          <td className="py-3 font-mono text-[10px] text-zinc-600">
                            {row.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SpotlightCard>
            </ScrollReveal>

            {/* Sidebar Info */}
            <div className="space-y-6">
              <ScrollReveal direction="right">
                <SpotlightCard className="p-6">
                  <h3 className="mb-4 font-mono text-xs font-bold tracking-wider text-zinc-100">
                    {copy.ui.certificationCheck.toUpperCase()}
                  </h3>
                  <div className="space-y-2">
                    {product.certifications.map((cert) => (
                      <div
                        key={cert}
                        className="flex items-center gap-2 rounded border border-emerald-500/10 bg-emerald-500/[0.02] px-3 py-2"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="font-mono text-[10px] text-emerald-400">
                          {cert}
                        </span>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.1}>
                <SpotlightCard className="p-6">
                  <h3 className="mb-4 font-mono text-xs font-bold tracking-wider text-zinc-100">
                    {locale === "ar" ? "توافق الكاميرا" : locale === "es" ? "COMPATIBILIDAD DE CÁMARA" : locale === "ru" ? "СОВМЕСТИМОСТЬ КАМЕРЫ" : "CAMERA COMPATIBILITY"}
                  </h3>
                  <div className="space-y-1.5">
                    {product.compatibility.map((cam) => (
                      <div
                        key={cam}
                        className="flex items-center gap-2 rounded px-3 py-1.5 text-zinc-400"
                      >
                        <Layers className="h-3 w-3 text-zinc-600" />
                        <span className="font-mono text-[10px]">{cam}</span>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.2}>
                <SpotlightCard className="p-6">
                  <h3 className="mb-4 font-mono text-xs font-bold tracking-wider text-zinc-100">
                    {locale === "ar" ? "مواصفات إضافية" : locale === "es" ? "ESPECIFICACIONES ADICIONALES" : locale === "ru" ? "ДОПОЛНИТЕЛЬНЫЕ ХАРАКТЕРИСТИКИ" : "ADDITIONAL SPECS"}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Thermometer className="mt-0.5 h-4 w-4 text-zinc-600" />
                      <div>
                        <p className="font-mono text-[10px] text-zinc-500">{copy.ui.temperatureRange}</p>
                        <p className="font-mono text-[10px] text-zinc-300">{product.tempRange}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Weight className="mt-0.5 h-4 w-4 text-zinc-600" />
                      <div>
                        <p className="font-mono text-[10px] text-zinc-500">{copy.ui.weight}</p>
                        <p className="font-mono text-[10px] text-zinc-300">{product.weight}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Wrench className="mt-0.5 h-4 w-4 text-zinc-600" />
                      <div>
                        <p className="font-mono text-[10px] text-zinc-500">{copy.ui.surfaceFinish}</p>
                        <p className="font-mono text-[10px] text-zinc-300">{product.finish}</p>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          GEO module 3 — Comparison Against the Incumbent Alternative
          Answer engines weight explicit trade-offs heavily on "X vs Y"
          queries; every row is a citable claim.
          ================================================================ */}
      <section
        className="border-t border-white/[0.06] py-16"
        aria-labelledby="geo-comparison"
      >
        <div className="container">
          <ScrollReveal>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/10 bg-amber-500/[0.03]">
                <Scale className="h-5 w-5 text-amber-500/80" />
              </div>
              <h2
                id="geo-comparison"
                className="font-sans text-2xl font-bold tracking-tight text-zinc-100"
              >
                {copy.ui.comparison}
              </h2>
            </div>
            <p className="mb-6 max-w-3xl font-mono text-xs leading-relaxed text-zinc-500">
               {locale === "ar" ? `${product.comparison.ours_label} مقارنةً بـ ${product.comparison.alternative_label} وفق الأبعاد التي تحدد مواصفة المنطقة الخطرة.` : locale === "es" ? `${product.comparison.ours_label} frente a ${product.comparison.alternative_label} según las dimensiones que determinan la especificación del área peligrosa.` : locale === "ru" ? `${product.comparison.ours_label} в сравнении с ${product.comparison.alternative_label} по размерам, определяющим спецификацию опасной зоны.` : `${product.comparison.ours_label} compared with a ${product.comparison.alternative_label} on the dimensions that decide a hazardous area specification.`}
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <SpotlightCard className="p-6">
              <div className="overflow-x-auto">
                <GeoComparison
                   caption={locale === "ar" ? `${product.name} مقارنةً بـ ${product.comparison.alternative_label}` : locale === "es" ? `${product.name} frente a ${product.comparison.alternative_label}` : locale === "ru" ? `${product.name} в сравнении с ${product.comparison.alternative_label}` : `${product.name} compared with a ${product.comparison.alternative_label}`}
                  oursLabel={product.comparison.ours_label}
                  alternativeLabel={product.comparison.alternative_label}
                  rows={product.comparison.rows}
                />
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-white/[0.06] py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-8 font-sans text-2xl font-bold tracking-tight text-zinc-100">
              {copy.ui.features}
            </h2>
          </ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.features.map((feature, i) => (
              <ScrollReveal key={feature} delay={i * 0.05}>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-4">
                  <CheckCircle2 className="mb-2 h-4 w-4 text-amber-500/60" />
                  <p className="font-mono text-[11px] leading-relaxed text-zinc-400">
                    {feature}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/[0.06] py-16">
        <div className="container">
          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-amber-500/10 bg-gradient-to-b from-zinc-900 to-zinc-950 p-8 text-center sm:p-12">
              <HardDrive className="mx-auto h-10 w-10 text-amber-500" />
              <h2 className="mt-4 font-sans text-2xl font-bold tracking-tight text-zinc-100">
                 {locale === "ar" ? "هل تحتاج إلى حوامل CNC مخصصة؟" : locale === "es" ? "¿Necesita soportes CNC personalizados?" : locale === "ru" ? "Нужны индивидуальные CNC-кронштейны?" : "Need Custom CNC Brackets?"}
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-400">
                {locale === "ar"
                  ? "اسحب ملفات CAD ثلاثية الأبعاد (.STEP, .STP, .DWG, .DXF) وسيصمم مهندسونا حوامل CNC دقيقة لتثبيت كاميرتك داخل هذا الغلاف."
                  : locale === "es"
                    ? "Arrastre sus archivos CAD 3D (.STEP, .STP, .DWG, .DXF) y nuestros ingenieros diseñarán soportes CNC de precisión para adaptar su cámara a esta carcasa."
                    : locale === "ru"
                      ? "Загрузите 3D-файлы CAD (.STEP, .STP, .DWG, .DXF), и наши инженеры разработают точные CNC-кронштейны для установки вашей камеры в этот корпус."
                      : "Drag your 3D CAD files (.STEP, .STP, .DWG, .DXF) and our engineers will design precision CNC brackets to fit your camera into this housing."}
              </p>
              <div className="mt-6">
                <Button
                  size="lg"
                  className="gap-2"
                  onClick={() => setCadDrawerOpen(true)}
                >
                  <HardDrive className="h-4 w-4" />
                   {locale === "ar" ? "إرسال نموذج ثلاثي الأبعاد" : locale === "es" ? "ENVIAR MODELO 3D" : locale === "ru" ? "ОТПРАВИТЬ 3D-МОДЕЛЬ" : "SUBMIT 3D MODEL"}
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== FAQ + SCHEMA + SEO LINKS ==================== */}
      <section className="border-t border-white/[0.06] py-16">
        <div className="container">
          <ProductSchema product={product} locale={locale} />
          <ProductFAQSchema product={product} extraFaqs={localizedFaqs} locale={locale} />
          <BreadcrumbListSchema
            items={[
               { name: copy.ui.homeBreadcrumb, url: siteConfig.url },
               { name: copy.page.productsLabel, url: `${siteConfig.url}/products` },
              { name: product.name, url: `${siteConfig.url}/products/${product.slug}` },
            ]}
          />

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-100 mb-8">
                {copy.ui.faq}
              </h2>
              <div className="space-y-4">
                {localizedFaqs.slice(0, 5).map((faq, i) => (
                  <div key={i} className="rounded-lg border border-white/[0.06] bg-white/[0.01] p-5">
                    <h3 className="font-mono text-xs font-bold tracking-wider text-zinc-200 mb-2">
                      {faq.question}
                    </h3>
                    <p className="font-mono text-[10px] leading-relaxed text-zinc-500">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <SEOInternalLinks
                 title={copy.ui.related}
                links={siblings.map((p) => ({
                  href: `/products/${p.slug}`,
                   text: `${p.name} — ${p.category_keyword} ${locale === "ar" ? "لتطبيقات" : locale === "es" ? "para" : locale === "ru" ? "для" : "for"} ${p.applications[0]}`,
                }))}
              />              <SEOInternalLinks
                 title={copy.ui.browseCategory}
                links={[
                  { href: "/products?cat=explosion-proof-light", text: "Explosion-Proof LED Lights — ATEX Certified for Zone 1/2 Illumination" },
                  { href: "/products?cat=junction-box", text: "Hazardous Area Junction Boxes — Ex e 316L/304 Signal & Power Distribution" },
                  { href: "/products?cat=cable-gland", text: "Ex d/Ex e Cable Glands — 316L Stainless Steel M16-M40 Sizes" },
                  { href: "/solutions/oil-gas", text: "Oil & Gas Refinery — Complete Zone 1 Surveillance Solution" },
                ]}
              />
              <SEOInternalLinks
                 title={copy.ui.certificationReports}
                links={[
                  { href: "/certifications", text: "ATEX 2014/34/EU — EU Explosion-Proof Equipment Directive" },
                  { href: "/certifications", text: "IECEx Certificate — International Explosion-Proof Certification" },
                  { href: "/certifications", text: "UL 1203 Listing — North American Hazardous Location Standard" },
                  { href: "/contact", text: "Request Full Certification Package — Submit Your Project Specs" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <CADUploadDrawer
        isOpen={cadDrawerOpen}
        onClose={() => setCadDrawerOpen(false)}
        productName={product.name}
      />
    </div>
  );
}
