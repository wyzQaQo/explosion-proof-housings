"use client";

import { useState, useMemo, useEffect } from "react";
import { useLocale } from "next-intl";
import { getCopy, getFaqs } from "@/lib/localized-content";
import { getLocalizedData } from "@/lib/localized-data";
import { useRouter } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Search, Shield, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-animations";
import { SpotlightCard, GlareHover } from "@/components/animations/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import products from "@/data/products.json";
import faqs from "@/data/faqs.json";
import { FAQPageSchema, BreadcrumbListSchema, ItemListSchema, ImageObjectSchema } from "@/components/structured-data";
import { SEOInternalLinks } from "@/components/seo-internal-links";
import { siteConfig } from "@/config/site";

function ProductsCatalog() {
  const locale = useLocale();
  const copy = getCopy(locale);
  const localizedData = getLocalizedData(locale);
  const localizedProducts = localizedData.products;
  const heading = copy.page.productsTitle;
  const categories = [
    { value: "all", label: copy.ui.allProducts },
    { value: "explosion-proof", label: copy.ui.cameraHousing },
    { value: "marine-grade", label: copy.ui.marineGrade },
    { value: "explosion-proof-light", label: copy.ui.exLight },
    { value: "junction-box", label: copy.ui.junctionBox },
    { value: "cable-gland", label: copy.ui.cableGland },
  ];
  const localizedFaqs = getFaqs(locale, "products", localizedData.faqs.products);
  const router = useRouter();
  const [search, setSearch] = useState("");
  // The catalogue always renders the full list first. Reading ?cat= through
  // useSearchParams during render would opt this subtree out of static
  // prerendering, and the prerendered HTML is what crawlers (and answer
  // engines) index — including the H1 and every product link. The deep link is
  // therefore applied after hydration instead.
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("cat");
    if (requested && categories.some((c) => c.value === requested)) {
      setActiveCategory(requested);
    }
  }, []);

  const selectCategory = (value: string) => {
    setActiveCategory(value);
    router.replace(value === "all" ? "/products" : `/products?cat=${value}`, {
      scroll: false,
    });
  };

  const filtered = useMemo(() => {
    return localizedProducts.filter((p) => {
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.material.toLowerCase().includes(search.toLowerCase());
      const matchCategory =
        activeCategory === "all" || p.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-white/[0.06] bg-zinc-950 pt-32 pb-16">
        <div className="container">
          <ScrollReveal>
            <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
              {copy.ui.catalog}
            </span>
            <h1 className="mt-2 font-sans text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
              {heading}
            </h1>
            <p className="mt-3 max-w-3xl font-mono text-xs leading-relaxed text-zinc-500">
              {locale === "ar" ? "تصنع 100EXCAM أغلفة كاميرات ومصابيح وصناديق توصيل ومداخل كبل للمناطق الخطرة من 316L وSS304، معتمدة وفق ATEX وIECEx وEx d IIC للمنشآت النفطية والبتروكيميائية والبحرية. يأتي كل منتج مع تتبع المواد واختبار ضغط هيدروستاتيكي وFAIR ووثائق الاعتماد." : locale === "es" ? "100EXCAM fabrica carcasas de cámara, luminarias, cajas de conexiones y prensaestopas para áreas peligrosas en 316L y SS304, certificados ATEX, IECEx y Ex d IIC. Cada producto incluye trazabilidad, prueba hidrostática, FAIR y documentación aplicable." : locale === "ru" ? "100EXCAM производит корпуса камер, светильники, соединительные коробки и кабельные вводы из 316L и SS304 для опасных зон, сертифицированные ATEX, IECEx и Ex d IIC. Каждое изделие поставляется с прослеживаемостью, гидростатическим отчётом, FAIR и сертификатами." : "100EXCAM manufactures explosion-proof camera housings, marine-grade housings, hazardous-area LED luminaires, junction boxes and cable glands in 316L stainless steel and SS304, certified to ATEX, IECEx and Ex d IIC. Every product ships with material traceability, a hydrostatic pressure report, dimensional FAIR and applicable certification documents."}
            </p>
          </ScrollReveal>

          {/* Filters */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => selectCategory(cat.value)}
                  className={cn(
                    "rounded border px-4 py-2 font-mono text-[11px] font-semibold tracking-wider transition-all",
                    activeCategory === cat.value
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-500"
                      : "border-white/[0.06] text-zinc-500 hover:border-white/[0.12] hover:text-zinc-300"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                 placeholder={copy.ui.search}
                className="w-full rounded border border-white/[0.08] bg-white/[0.02] py-2 pl-9 pr-4 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-amber-500/40 focus:outline-none sm:w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16">
        <div className="container">
          {/* Product cards are H3. Without a section heading between the H1 and the
              grid the document jumps a level, so this labels the grid. */}
          <h2 className="mb-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
             {copy.page.productsTitle}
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
                <ScrollReveal key={product.id} delay={i * 0.05}>
                  <Link href={`/products/${product.slug}`}>
                    <GlareHover>
                      <SpotlightCard className="group h-full p-6">
                        <div className="mb-4 flex items-center justify-between">
                          <Badge variant={product.category === "explosion-proof" ? "spec" : "default"}>
                            {product.categoryName}
                          </Badge>
                          <span className="font-mono text-sm font-bold text-amber-500">
                            ${product.price.toLocaleString()}
                          </span>
                        </div>

                        {/* Product photo: clean white-background WebP, sourced from a verified 1688 supplier listing */}
                        {product.image ? (
                          <div className="mb-4 flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg border border-white/[0.04] bg-white">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={product.image}
                              alt={product.imageAlt || `${product.name} explosion-proof camera housing`}
                              title={product.imageTitle || product.name}
                              loading="lazy"
                              decoding="async"
                              width={800}
                              height={800}
                              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        ) : (
                          <div className="mb-4 flex aspect-square w-full items-center justify-center rounded-lg border border-white/[0.04] bg-zinc-900/50">
                            <div className="text-center">
                              <Shield className="mx-auto h-12 w-12 text-zinc-700 transition-transform duration-500 group-hover:scale-110 group-hover:text-zinc-600" />
                              <p className="mt-2 font-mono text-[9px] text-zinc-600">
                                {product.materialGrade}
                              </p>
                            </div>
                          </div>
                        )}

                        <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100 transition-colors group-hover:text-amber-500">
                          {product.name}
                        </h3>
                        <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-500 line-clamp-2">
                          {product.shortDescription}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          <span className="spec-badge flex items-center gap-1 text-[9px]">
                            {product.exProofRating}
                          </span>
                          <span className="spec-badge flex items-center gap-1 text-[9px]">
                            {product.ipRating}
                          </span>
                          <span className="spec-badge flex items-center gap-1 text-[9px]">
                            {product.materialGrade}
                          </span>
                        </div>

                        <div className="mt-4 flex items-center gap-1 font-mono text-[10px] text-amber-500 opacity-0 transition-opacity group-hover:opacity-100">
                           {copy.ui.viewSpecs}
                          <ArrowRight className="h-3 w-3" />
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
              <Shield className="mx-auto h-12 w-12 text-zinc-700" />
              <p className="mt-4 font-mono text-sm text-zinc-500">
                 {copy.ui.noResults}
              </p>
              <button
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
      <section className="border-t border-white/[0.06] py-16">
        <div className="container">
          <ImageObjectSchema images={localizedProducts.filter((p) => Boolean(p.image)).map((p) => ({ url: p.image as string, caption: (p.imageAlt as string) || p.name }))} />
          <FAQPageSchema faqs={localizedFaqs} />
          <BreadcrumbListSchema
            items={[
                { name: copy.ui.homeBreadcrumb, url: siteConfig.url },
                { name: copy.page.productsLabel, url: `${siteConfig.url}/products` },
            ]}
          />
          <ItemListSchema
            items={products.slice(0, 12).map((p) => ({
              name: p.name,
              slug: p.slug,
              description: p.shortDescription,
            }))}
          />

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-100 mb-8">
                {copy.faqTitle.products}
              </h2>
              <div className="space-y-4">
                {localizedFaqs.map((faq, i) => (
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
                title={copy.ui.browseCategories}
                links={[
                  { href: "/products?cat=explosion-proof", text: "Explosion-Proof Camera Housings — ATEX/IECEx Zone 1/2 PTZ Enclosures" },
                  { href: "/products?cat=explosion-proof-light", text: "Explosion-Proof LED Lights — ATEX 100W/50W Floodlights & Luminaires" },
                  { href: "/products?cat=junction-box", text: "Hazardous Area Junction Boxes — Ex e 316L/304 Terminal Enclosures" },
                  { href: "/products?cat=cable-gland", text: "Ex d/Ex e Cable Glands — M16-M40 Dual-Certified Stainless Steel" },
                  { href: "/products?cat=marine-grade", text: "Marine-Grade Enclosures — C5-M Salt Spray Rated Camera Housings" },
                ]}
              />
              <SEOInternalLinks
                title={copy.ui.industrySolutions}
                links={[
                  { href: "/solutions/oil-gas", text: "Oil & Gas Refinery — Zone 1 ATEX Certified Surveillance" },
                  { href: "/solutions/marine-offshore", text: "Marine & Offshore — C5-M Corrosion Rated Camera Enclosures" },
                   { href: "/contact", text: locale === "ar" ? "طلب عرض حوامل CNC مخصصة — أرسلوا متطلبات المشروع" : locale === "es" ? "Solicitar cotización de soportes CNC — Comparta los requisitos del proyecto" : locale === "ru" ? "Запросить расчёт CNC-кронштейна — Передайте требования проекта" : "Request Custom CNC Bracket Quotation — Share Your Project Requirements" },
                  { href: "/guides/atex-zone-1-vs-zone-2", text: "ATEX Zone 1 vs Zone 2 Camera Housing Guide" },
                  { href: "/guides/explosion-proof-housing-for-axis-ptz", text: "Explosion-Proof Camera Housing for Axis PTZ — 316L Compatibility Guide" },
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
