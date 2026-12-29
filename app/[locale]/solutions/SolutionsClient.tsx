"use client";

import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { Shield, Flame, Anchor, Beaker, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-animations";
import { SpotlightCard } from "@/components/animations/spotlight-card";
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

export default function SolutionsPage() {
  const locale = useLocale();
  const copy = getCopy(locale);
  const localizedData = getLocalizedData(locale);
  const heading = copy.page.solutionsTitle;
  const localizedFaqs = getFaqs(locale, "solutions", localizedData.faqs.solutions);
  return (
    <div className="min-h-screen">
      <section className="border-b border-white/[0.06] bg-zinc-950 pt-32 pb-16">
        <div className="container">
          <ScrollReveal>
            <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
              {copy.ui.industrySolutions}
            </span>
            <h1 className="mt-2 font-sans text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
              {heading}
            </h1>
            <p className="mt-3 max-w-2xl font-mono text-xs leading-relaxed text-zinc-500">
              {locale === "de" ? "Vorkonfigurierte Ex-d-IIC-T6- und Dual-Spektrum-Wärmebildlösungen mit vollständiger Werkstoffrückverfolgbarkeit und Druckprüfberichten — bereit für EPC-Projekte." : locale === "ar" ? "حلول أغلفة مسبقة الهندسة مع وثائق اعتماد كاملة وتتبع للمواد وتقارير اختبار الضغط، جاهزة لتقديم مشاريع EPC." : locale === "es" ? "Soluciones de carcasas prediseñadas con documentación completa, trazabilidad de materiales e informes de presión, listas para proyectos EPC." : locale === "ru" ? "Предварительно спроектированные решения с полными сертификатами, прослеживаемостью материалов и отчётами о давлении для EPC-проектов." : "Pre-engineered enclosure solutions with complete certification documentation, material traceability, and pressure test reports — ready for EPC project submission."}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2">
            {localizedData.solutions.map((solution, i) => {
              const Icon = iconMap[solution.icon] || Shield;
              return (
                <ScrollReveal key={solution.id} delay={i * 0.1}>
                  <Link href={`/solutions/${solution.slug}`}>
                    <SpotlightCard className="group h-full p-8">
                      <div className="flex items-start gap-6">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-amber-500/10 bg-amber-500/[0.03]">
                          <Icon className="h-7 w-7 text-amber-500/80 transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        <div className="flex-1">
                          <h2 className="font-mono text-lg font-bold tracking-wider text-zinc-100 transition-colors group-hover:text-amber-500">
                            {solution.name}
                          </h2>
                          <p className="mt-2 font-mono text-xs font-semibold text-zinc-400">
                            {solution.headline}
                          </p>
                          <p className="mt-3 font-mono text-[11px] leading-relaxed text-zinc-500">
                            {solution.subheadline}
                          </p>
                          <div className="mt-4 flex items-center gap-1 font-mono text-[10px] text-amber-500 opacity-0 transition-opacity group-hover:opacity-100">
                             {copy.ui.fullSolution}
                            <ArrowRight className="h-3 w-3" />
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== FAQ + SEO ==================== */}
      <section className="cv-auto border-t border-white/[0.06] py-16">
        <div className="container">
          <FAQPageSchema faqs={localizedFaqs} />
          <BreadcrumbListSchema
            items={[
               { name: copy.ui.homeBreadcrumb, url: siteConfig.url },
               { name: copy.page.solutionsLabel, url: `${siteConfig.url}/solutions` },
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
                 title={copy.ui.certifiedProducts}
                links={[
                  { href: "/products/exh2-dual-thermal-ptz", text: "EXH2-DualThermal-PTZ — Hydrogen Electrolyzer Ex d IIC T6 Dual-Spectrum PTZ" },
                  { href: "/products/exoffshore-dual-thermal-c5m", text: "EXOffshore-DualThermal-C5M — Offshore C5-M & Ex d IIC T6 Dual-Spectrum Pan-Tilt" },
                  { href: "/products/exptz-316l-pro", text: "EXPTZ-316L Pro — ATEX Zone 1 Camera Housing for Oil & Gas" },
                  { href: "/products/marinepro-ss304", text: "MarinePro SS304 — C5-M Marine-Grade Enclosure for Offshore" },
                ]}
              />
              <SEOInternalLinks
                 title={copy.ui.relatedResources}
                links={[
                  { href: "/certifications", text: "ATEX/IECEx/UL Certification — Equipment Marking & Standards Explained" },
                  { href: "/products", text: "Complete Hazardous Area Product Catalog — All Models" },
                  { href: "/articles/hydrogen-electrolyzer-dual-spectrum-thermal-ex-d-iic-guide", text: "Dual-Spectrum Thermal Ex d IIC Technical Article" },
                  { href: "/contact", text: "Submit EPC Project Specifications — Get Consolidated Quotation" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
