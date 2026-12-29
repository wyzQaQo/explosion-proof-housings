"use client";

import { useState, useMemo, useEffect } from "react";
import { useLocale } from "next-intl";
import { getCopy, getFaqs } from "@/lib/localized-content";
import { getLocalizedData } from "@/lib/localized-data";
import { Link, useRouter } from "@/i18n/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Search, Shield, ArrowRight, ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-animations";
import { SpotlightCard, GlareHover } from "@/components/animations/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { FAQPageSchema, BreadcrumbListSchema, ItemListSchema, ImageObjectSchema } from "@/components/structured-data";
import { SEOInternalLinks } from "@/components/seo-internal-links";
import { siteConfig } from "@/config/site";

function ProductsCatalog() {
  const locale = useLocale();
  const copy = getCopy(locale);
  const localizedData = getLocalizedData(locale);
  const localizedProducts = localizedData.products;
  const heading = copy.page.productsTitle;

  const categories = useMemo(
    () => [
      { value: "all", label: copy.ui.allProducts },
      { value: "dual-spectrum-thermal", label: copy.ui.dualSpectrumThermal },
      { value: "explosion-proof", label: copy.ui.cameraHousing },
      { value: "marine-grade", label: copy.ui.marineGrade },
      { value: "accessories", label: copy.ui.accessories },
    ],
    [copy.ui]
  );

  const localizedFaqs = getFaqs(locale, "products", localizedData.faqs.products);
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedCat = params.get("cat");
    const requestedSearch = params.get("search");
    if (requestedCat && categories.some((c) => c.value === requestedCat)) {
      setActiveCategory(requestedCat);
    }
    if (requestedSearch) {
      setSearch(requestedSearch);
    }
  }, [categories]);

  const selectCategory = (value: string) => {
    setActiveCategory(value);
    router.replace(value === "all" ? "/products" : `/products?cat=${value}`, {
      scroll: false,
    });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return localizedProducts.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.exProofRating.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q);
      const matchCategory =
        activeCategory === "all" || p.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [search, activeCategory, localizedProducts]);

  const introCopy =
    locale === "de"
      ? "100EXCAM fertigt explosionsgeschützte Kameragehäuse, Dual-Spektrum-Wärmebildgehäuse (Germanium LWIR + Borosilikat) für Wasserstoff-Elektrolyseure und Offshore-Plattformen sowie C5-M-Marinegehäuse in 316L, SS304 und Titan Grade 2 — zertifiziert nach ATEX, IECEx und Ex d IIC T6."
      : locale === "ar"
        ? "تصنع 100EXCAM أغلفة كاميرات مقاومة للانفجار وأغلفة تصوير حراري مزدوج الطيف (جرمانيوم LWIR + بوروسيليكات) لمحللات الهيدروجين والمنصات البحرية، وأغلفة بحرية C5-M من فولاذ 316L وSS304 والتيتانيوم، وفق معايير ATEX وIECEx وEx d IIC T6."
        : locale === "es"
          ? "100EXCAM fabrica carcasas antideflagrantes, carcasas térmicas de doble espectro (germanio LWIR + borosilicato) para electrolizadores de hidrógeno y plataformas offshore, y carcasas marinas C5-M en 316L, SS304 y titanio Grado 2, certificadas ATEX, IECEx y Ex d IIC T6."
          : locale === "ru"
            ? "100EXCAM производит взрывозащищённые корпуса камер, двухспектральные тепловизионные корпуса (германий LWIR + боросиликат) для водородных электролизёров и шельфа, а также морские корпуса C5-M из стали 316L, SS304 и титана Grade 2 по стандартам ATEX, IECEx и Ex d IIC T6."
            : "100EXCAM manufactures explosion-proof camera housings, dual-spectrum thermal enclosures (DLC germanium LWIR + borosilicate) for green hydrogen electrolyzers and offshore decks, and C5-M marine-grade housings in 316L, SS304 and Grade 2 titanium, certified to ATEX, IECEx and Ex d IIC T6.";

  const quoteOnReqLabel =
    locale === "de"
      ? "Auf Anfrage"
      : locale === "ar"
        ? "حسب الطلب"
        : locale === "es"
          ? "Bajo consulta"
          : locale === "ru"
            ? "По запросу"
            : "Quote on RFQ";

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-white/[0.06] bg-zinc-950 pb-16 pt-32">
        <div className="container">
          <ScrollReveal>
            <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
              {copy.ui.catalog}
            </span>
            <h1 className="mt-2 font-sans text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
              {heading}
            </h1>
            <p className="mt-3 max-w-3xl font-mono text-xs leading-relaxed text-zinc-400">
              {introCopy}
            </p>
          </ScrollReveal>

          {/* Filters */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => selectCategory(cat.value)}
                  className={cn(
                    "rounded border px-4 py-2 font-mono text-[11px] font-semibold tracking-wider transition-all",
                    activeCategory === cat.value
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                      : "border-white/[0.06] text-zinc-400 hover:border-white/[0.14] hover:text-zinc-200"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={copy.ui.search}
                aria-label={copy.ui.search}
                className="w-full rounded border border-white/[0.08] bg-white/[0.02] py-2 pe-4 ps-9 font-mono text-xs text-zinc-200 placeholder:text-zinc-500 focus:border-amber-500/40 focus:outline-none sm:w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
            {copy.page.productsTitle} ({filtered.length})
          </h2>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + search}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((product, i) => (
                <ScrollReveal key={product.id} delay={Math.min(i * 0.03, 0.3)}>
                  <Link href={`/products/${product.slug}`} className="cq-card block h-full">
                    <GlareHover className="h-full">
                      <SpotlightCard className="group h-full p-6">
                        <div className="cq-card-meta mb-4 flex items-center justify-between gap-2">
                          <Badge
                            variant={
                              product.category === "dual-spectrum-thermal"
                                ? "cert"
                                : product.category === "explosion-proof"
                                  ? "spec"
                                  : "default"
                            }
                          >
                            {product.categoryName}
                          </Badge>
                          <span className="font-mono text-sm font-bold text-amber-500">
                            {product.price > 0 ? `$${product.price.toLocaleString()}` : quoteOnReqLabel}
                          </span>
                        </div>

                        {product.image ? (
                          <div className="mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-white/[0.06] bg-white p-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={product.image}
                              alt={product.imageAlt || `${product.name} ${product.category_keyword}`}
                              title={product.imageTitle || product.name}
                              loading="lazy"
                              decoding="async"
                              width={800}
                              height={600}
                              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        ) : (
                          <div className="mb-4 flex aspect-[4/3] w-full items-center justify-center rounded-lg border border-white/[0.04] bg-zinc-900/50">
                            <div className="text-center">
                              <Shield className="mx-auto h-12 w-12 text-zinc-700" aria-hidden="true" />
                              <p className="mt-2 font-mono text-[9px] text-zinc-600">
                                {product.materialGrade}
                              </p>
                            </div>
                          </div>
                        )}

                        <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100 transition-colors group-hover:text-amber-500">
                          {product.name}
                        </h3>
                        <p className="mt-2 line-clamp-2 font-mono text-[11px] leading-relaxed text-zinc-400">
                          {product.shortDescription}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          <span className="spec-badge text-[9px]">{product.exProofRating}</span>
                          <span className="spec-badge text-[9px]">{product.ipRating}</span>
                          <span className="spec-badge text-[9px]">{product.materialGrade}</span>
                        </div>

                        <div className="mt-4 flex items-center gap-1 font-mono text-[10px] text-amber-500 opacity-0 transition-opacity group-hover:opacity-100">
                          {copy.ui.viewSpecs}
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </div>
                      </SpotlightCard>
                    </GlareHover>
                  </Link>
                </ScrollReveal>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <Shield className="mx-auto h-12 w-12 text-zinc-700" aria-hidden="true" />
              <p className="mt-4 font-mono text-sm text-zinc-500">{copy.ui.noResults}</p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  selectCategory("all");
                }}
                className="mt-2 font-mono text-xs text-amber-500 hover:text-amber-400"
              >
                {copy.ui.clearFilters}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ==================== FAQ + SEO ==================== */}
      <section className="cv-auto border-t border-white/[0.06] py-16">
        <div className="container">
          <ImageObjectSchema
            images={localizedProducts
              .filter((p) => Boolean(p.image))
              .map((p) => ({
                url: p.image as string,
                caption: (p.imageAlt as string) || p.name,
              }))}
          />
          <FAQPageSchema faqs={localizedFaqs} />
          <BreadcrumbListSchema
            items={[
              { name: copy.ui.homeBreadcrumb, url: `${siteConfig.url}/${locale}` },
              { name: copy.page.productsLabel, url: `${siteConfig.url}/${locale}/products` },
            ]}
          />
          <ItemListSchema
            locale={locale}
            items={localizedProducts.slice(0, 15).map((p) => ({
              name: p.name,
              slug: p.slug,
              description: p.shortDescription,
            }))}
          />

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-8 font-sans text-2xl font-bold tracking-tight text-zinc-100">
                {copy.faqTitle.products}
              </h2>
              <div className="space-y-3">
                {localizedFaqs.map((faq, i) => (
                  <details
                    key={faq.question}
                    open={i === 0}
                    className="group rounded-lg border border-white/[0.06] bg-white/[0.01] p-5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-mono text-xs font-bold tracking-wider text-zinc-200">
                      <span>{faq.question}</span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 font-mono text-[11px] leading-relaxed text-zinc-400">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
            <div className="space-y-8">
              <SEOInternalLinks
                title={copy.ui.browseCategories}
                links={[
                  { href: "/products?cat=dual-spectrum-thermal", text: "Dual-Spectrum Thermal Housings — Ex d IIC T6 Hydrogen & Offshore Enclosures" },
                  { href: "/products?cat=explosion-proof", text: "Explosion-Proof Camera Housings — ATEX/IECEx Zone 1/2 PTZ & Fixed Enclosures" },
                  { href: "/products?cat=marine-grade", text: "Marine-Grade Enclosures — C5-M Salt Spray Rated Camera Housings" },
                  { href: "/products?cat=accessories", text: "Mounting Brackets & Accessories — 316L Stainless PTZ Mounts" },
                ]}
              />
              <SEOInternalLinks
                title={copy.ui.industrySolutions}
                links={[
                  { href: "/solutions/hydrogen-electrolyzer", text: "Hydrogen Electrolyzer & Offshore Thermal — Ex d IIC T6 Dual-Spectrum Guide" },
                  { href: "/solutions/oil-gas", text: "Oil & Gas Refinery — Zone 1 ATEX Certified Surveillance" },
                  { href: "/solutions/marine-offshore", text: "Marine & Offshore — C5-M Corrosion Rated Camera Enclosures" },
                  { href: "/contact", text: "Request Custom CNC Bracket Quotation — Share Your Project Requirements" },
                  { href: "/guides/atex-zone-1-vs-zone-2", text: "ATEX Zone 1 vs Zone 2 Camera Housing Guide" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ProductsPage() {
  return <ProductsCatalog />;
}
