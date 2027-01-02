"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import {
  Shield,
  HardDrive,
  ChevronRight,
  Flame,
  Anchor,
  Beaker,
  CheckCircle2,
  ArrowRight,
  Lock,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-animations";
import { InlineProductLink } from "@/components/inline-product-link";
import { inlineLink } from "@/lib/inline-links";
import { SpotlightCard } from "@/components/animations/spotlight-card";
import { CADUploadDrawer } from "@/components/cad-upload-drawer";
import { Button } from "@/components/ui/button";
import solutions from "@/data/solutions.json";
import products from "@/data/products.json";
import faqs from "@/data/faqs.json";
import { FAQPageSchema, BreadcrumbListSchema } from "@/components/structured-data";
import { SEOInternalLinks } from "@/components/seo-internal-links";
import { siteConfig } from "@/config/site";
import { getCopy, getFaqs } from "@/lib/localized-content";
import { getLocalizedData } from "@/lib/localized-data";

const iconMap: Record<string, React.ElementType> = {
  flame: Flame,
  anchor: Anchor,
  shield: Shield,
  beaker: Beaker,
};

export function SolutionDetailContent({ industry, locale = "en" }: { industry: string; locale?: string }) {
  const [cadDrawerOpen, setCadDrawerOpen] = useState(false);
  const localizedData = getLocalizedData(locale);
  const solution = localizedData.solutions.find((s) => s.slug === industry);
  const copy = getCopy(locale);
  const localizedFaqs = getFaqs(locale, "solutions", localizedData.faqs.solutions);

  if (!solution) {
    notFound();
  }

  const Icon = iconMap[solution.icon] || Shield;
  const recommendedProducts = localizedData.products.filter((p) =>
    solution.recommendedProducts.includes(p.id)
  );
  // First-two-paragraph product links: only real (priced) recommended products.
  const linkable = recommendedProducts.filter((p) => p.price > 0);
  const subLink = linkable[0] ? inlineLink(locale, linkable[0]) : null;
  const challengeLink = linkable[1] ? inlineLink(locale, linkable[1]) : null;
  const solutionLabel =
    locale === "de"
      ? { "hydrogen-electrolyzer": "Dual-Spektrum Wärmebild-Ex-Gehäuse", "border-security": "Kameragehäuse für kritische Infrastruktur", chemical: "Ex-Kameragehäuse für Chemieanlagen", "marine-offshore": "Offshore-Marine-Kameragehäuse", "oil-gas": "Ex-Kameragehäuse für Öl & Gas" }[solution.id]
      : locale === "ar"
        ? { "hydrogen-electrolyzer": "أغلفة حرارية مزدوجة الطيف Ex d IIC", "border-security": "كاميرات أمن الحدود", chemical: "كاميرا مقاومة للانفجار للمصانع الكيميائية", "marine-offshore": "غلاف كاميرا بحري للمنصات البحرية", "oil-gas": "كاميرا مقاومة للانفجار للنفط والغاز" }[solution.id]
        : locale === "es"
          ? { "hydrogen-electrolyzer": "carcasa térmica doble espectro Ex d IIC", "border-security": "cámara para seguridad fronteriza", chemical: "cámara antideflagrante para planta química", "marine-offshore": "carcasa de cámara marina offshore", "oil-gas": "cámara antideflagrante para petróleo y gas" }[solution.id]
          : locale === "ru"
            ? { "hydrogen-electrolyzer": "двухспектральный тепловизионный корпус Ex d IIC", "border-security": "корпус камеры для охраны границ", chemical: "взрывозащищённая камера для химического производства", "marine-offshore": "морской корпус камеры для платформ", "oil-gas": "взрывозащищённая камера для нефтегаза" }[solution.id]
            : { "hydrogen-electrolyzer": "Dual-Spectrum Thermal Ex d IIC Housing", "border-security": "Border Security Camera Housing", chemical: "Chemical Plant Explosion-Proof Camera", "marine-offshore": "Offshore Marine Camera Housing", "oil-gas": "Oil and Gas Explosion-Proof Camera Housing" }[solution.id];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="border-b border-white/[0.06] bg-zinc-950 pt-32 pb-16">
        <div className="container">
          <nav className="mb-8 flex items-center gap-2 font-mono text-[10px] text-zinc-600">
            <Link href="/" className="hover:text-zinc-400">{copy.ui.home.toUpperCase()}</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/solutions" className="hover:text-zinc-400">{copy.ui.solutions.toUpperCase()}</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-amber-500">{solution.name.toUpperCase()}</span>
          </nav>

          <ScrollReveal>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-amber-500/10 bg-amber-500/[0.03]">
                <Icon className="h-8 w-8 text-amber-500/80" />
              </div>
              <div>
                <h1 className="font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                  {solution.name} {solutionLabel}
                </h1>
                <p className="mt-1 font-mono text-sm font-semibold text-zinc-400">
                  {solution.headline}
                </p>
              </div>
            </div>
            <p className="max-w-3xl font-mono text-xs leading-relaxed text-zinc-500">
              {solution.subheadline}
              {subLink ? (
                <>
                  {" "}
                  <InlineProductLink href={subLink.href} anchor={subLink.anchor} />
                </>
              ) : null}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
            {copy.ui.challenge}
          </h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {solution.challenges.map((challenge, i) => (
              <ScrollReveal key={challenge.title} delay={i * 0.1}>
                <SpotlightCard className="p-6">
                   <h3 className="mb-3 font-mono text-sm font-bold tracking-wider text-red-400">
                     {locale === "de" ? `HERAUSFORDERUNG 0${i + 1}` : locale === "ar" ? `التحدي 0${i + 1}` : locale === "es" ? `DESAFÍO 0${i + 1}` : locale === "ru" ? `ЗАДАЧА 0${i + 1}` : `CHALLENGE 0${i + 1}`}
                  </h3>
                  <h4 className="font-sans text-lg font-bold text-zinc-100">
                    {challenge.title}
                  </h4>
                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-500">
                    {challenge.description}
                    {i === 0 && challengeLink ? (
                      <>
                        {" "}
                        <InlineProductLink href={challengeLink.href} anchor={challengeLink.anchor} />
                      </>
                    ) : null}
                  </p>
                  <div className="mt-4 rounded-lg border border-emerald-500/10 bg-emerald-500/[0.02] p-3">
                    <span className="font-mono text-[9px] font-semibold tracking-wider text-emerald-400">
                      {copy.ui.solution.toUpperCase()}
                    </span>
                    <p className="mt-1 font-mono text-[10px] leading-relaxed text-zinc-400">
                      {challenge.ourSolution}
                    </p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Products */}
      <section className="cv-auto border-t border-white/[0.06] py-16">
        <div className="container">
          <ScrollReveal>
            <h2 className="mb-8 font-sans text-2xl font-bold tracking-tight text-zinc-100">
              {copy.ui.recommended} — {solution.name}
            </h2>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedProducts.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.1}>
                <Link href={`/products/${product.slug}`}>
                  <SpotlightCard className="group p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="spec-badge text-[10px]">
                        {product.exProofRating}
                      </span>
                      <span className="font-mono text-sm font-bold text-amber-500">
                        ${product.price.toLocaleString()}
                      </span>
                    </div>
                    <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100 transition-colors group-hover:text-amber-500">
                      {product.name}
                    </h3>
                    <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-500 line-clamp-2">
                      {product.shortDescription}
                    </p>
                    <div className="mt-4 flex items-center gap-1 font-mono text-[10px] text-amber-500 opacity-0 transition-opacity group-hover:opacity-100">
                      {copy.ui.specs.toUpperCase()}
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </SpotlightCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* White-Label Message */}
      <section className="border-t border-white/[0.06] py-16">
        <div className="container">
          <ScrollReveal>
            <div className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-8">
              <div className="flex items-center gap-3 mb-4">
                <Lock className="h-5 w-5 text-emerald-400" />
                <h3 className="font-mono text-sm font-bold tracking-wider text-emerald-400">
                   {locale === "de" ? "WHITE-LABEL & NDA-FÄHIG" : locale === "ar" ? "علامة بيضاء وجاهز لاتفاقية NDA" : locale === "es" ? "MARCA BLANCA Y LISTO PARA NDA" : locale === "ru" ? "WHITE-LABEL И ГОТОВНОСТЬ К NDA" : "WHITE-LABEL & NDA-READY"}
                </h3>
              </div>
              <p className="font-mono text-xs leading-relaxed text-zinc-400">
                {solution.whiteLabelMessage}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/[0.06] py-16">
        <div className="container">
          <ScrollReveal>
            <div className="text-center">
              <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-100">
                 {locale === "de" ? `Projektanforderungen für ${solution.name} besprechen?` : locale === "ar" ? `هل أنتم مستعدون لمناقشة متطلبات ${solution.name}؟` : locale === "es" ? `¿Listo para hablar de sus requisitos de ${solution.name}?` : locale === "ru" ? `Обсудить требования к ${solution.name}?` : `Ready to Discuss Your ${solution.name} Requirements?`}
              </h2>
               <p className="mx-auto mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-500">
                 {locale === "de" ? "Senden Sie uns Kameraspezifikationen und Standortbedingungen. Unsere Ingenieure empfehlen die optimale Gehäusekonfiguration samt Nachweisen." : locale === "ar" ? "أرسلوا مواصفات الكاميرا وظروف الموقع. سيوصي مهندسونا بالتكوين الأمثل للغلاف مع وثائق امتثال كاملة." : locale === "es" ? "Envíenos las especificaciones de la cámara y las condiciones del sitio. Nuestros ingenieros recomendarán la configuración óptima con documentación completa de cumplimiento." : locale === "ru" ? "Передайте характеристики камеры и условия объекта. Инженеры предложат оптимальную конфигурацию корпуса с полным комплектом документов соответствия." : "Send us your camera specifications and site conditions. Our engineers will recommend the optimal housing configuration with complete compliance documentation."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Button
                  size="lg"
                  className="gap-2"
                  onClick={() => setCadDrawerOpen(true)}
                >
                  <HardDrive className="h-4 w-4" />
                   {copy.ui.submit}
                </Button>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="gap-2">
                  {copy.ui.contactEngineering.toUpperCase()}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== FAQ + SCHEMA + SEO LINKS ==================== */}
      <section className="border-t border-white/[0.06] py-16">
        <div className="container">
          <FAQPageSchema faqs={localizedFaqs} />
          <BreadcrumbListSchema
            items={[
               { name: copy.ui.homeBreadcrumb, url: siteConfig.url },
               { name: copy.page.solutionsLabel, url: `${siteConfig.url}/solutions` },
              { name: solution.name, url: `${siteConfig.url}/solutions/${solution.slug}` },
            ]}
          />

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-100 mb-8">
                {copy.faqTitle.solutions}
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
                 title={copy.ui.recommended}
                links={recommendedProducts.map((p) => ({
                  href: `/products/${p.slug}`,
                  text: `${p.name} — ${p.shortDescription}`,
                }))}
              />
              <SEOInternalLinks
                 title={copy.ui.industrySolutions}
                links={localizedData.solutions
                  .filter((s) => s.id !== solution.id)
                  .map((s) => ({
                    href: `/solutions/${s.slug}`,
                    text: `${s.name} — ${s.headline}`,
                  }))}
              />
              <SEOInternalLinks
                 title={copy.ui.relatedResources}
                links={[
                  { href: "/certifications", text: "ATEX/IECEx/UL Certification Documentation — Full Technical Specs" },
                  { href: "/products", text: "Complete Hazardous Area Product Catalog — All Models" },
                  { href: "/contact", text: "Submit Project Specifications — Request a Custom Quotation" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <CADUploadDrawer
        isOpen={cadDrawerOpen}
        onClose={() => setCadDrawerOpen(false)}
      />
    </div>
  );
}
