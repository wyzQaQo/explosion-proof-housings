"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Shield, Mail, MessageCircle, Lock } from "lucide-react";
import { companyInfo, siteConfig } from "@/config/site";
import { getCopy } from "@/lib/localized-content";

const footerLinks = {
  Products: [
    { href: "/products?cat=dual-spectrum-thermal" },
    { href: "/products?cat=explosion-proof" },
    { href: "/products?cat=marine-grade" },
    { href: "/products?cat=accessories" },
  ],
  Solutions: [
    { href: "/solutions/hydrogen-electrolyzer" },
    { href: "/solutions/oil-gas" },
    { href: "/solutions/marine-offshore" },
    { href: "/solutions/chemical" },
  ],
  Compliance: [
    { href: "/certifications" },
    { href: "/guides/atex-zone-1-vs-zone-2" },
    { href: "/articles" },
    { href: "/solutions/border-security" },
  ],
  Company: [
    { href: "/contact" },
    { href: "/products" },
    { href: "/solutions" },
    { href: "/certifications" },
  ],
};

const translatedLinks: Record<string, readonly string[]> = {
  en: [
    "Dual-Spectrum Thermal Ex d",
    "Explosion-Proof Housings",
    "Marine-Grade Enclosures",
    "Mounting Brackets & Kits",
    "Hydrogen Electrolyzer & Offshore",
    "Oil & Gas Refinery",
    "Marine & Offshore",
    "Chemical Processing",
    "ATEX / IECEx / UL Compliance",
    "Zone 1 vs Zone 2 Guide",
    "Technical Articles",
    "Border & Critical Infrastructure",
    "Request Engineering Quote",
    "Full Product Catalogue",
    "Industry Solutions",
    "Quality & Traceability",
  ],
  de: [
    "Dual-Spektrum Wärmebild Ex d",
    "Ex-geschützte Kameragehäuse",
    "Marine-Gehäuse (C5-M)",
    "Montagehalterungen & Zubehör",
    "Wasserstoff-Elektrolyse & Offshore",
    "Öl- & Gasraffinerien",
    "Marine- & Offshore-Plattformen",
    "Chemische Verfahrenstechnik",
    "ATEX- / IECEx- / UL-Konformität",
    "Leitfaden Zone 1 vs. Zone 2",
    "Fachartikel & Leitfäden",
    "Kritische Infrastruktur",
    "Angebot & CAD anfordern",
    "Gesamtkatalog Produkte",
    "Branchenlösungen",
    "Qualität & Rückverfolgbarkeit",
  ],
  ar: [
    "أغلفة حرارية مزدوجة الطيف Ex d",
    "أغلفة كاميرات مقاومة للانفجار",
    "أغلفة بحرية C5-M",
    "حوامل وأطقم التركيب",
    "محللات الهيدروجين والمنصات البحرية",
    "مصافي النفط والغاز",
    "المنصات البحرية",
    "المعالجة الكيميائية",
    "امتثال ATEX / IECEx / UL",
    "دليل المنطقة 1 مقابل المنطقة 2",
    "المقالات والأدلة الفنية",
    "أمن الحدود والبنية الحيوية",
    "طلب عرض سعر هندسي",
    "كتالوج المنتجات الكامل",
    "حلول القطاعات",
    "الجودة وتتبع المواد",
  ],
  es: [
    "Térmica doble espectro Ex d",
    "Carcasas antideflagrantes",
    "Carcasas marinas C5-M",
    "Soportes y kits de montaje",
    "Electrolizadores H₂ y offshore",
    "Refinerías de petróleo y gas",
    "Plataformas marinas y offshore",
    "Procesamiento químico",
    "Cumplimiento ATEX / IECEx / UL",
    "Guía Zona 1 frente a Zona 2",
    "Artículos técnicos",
    "Fronteras e infraestructuras críticas",
    "Solicitar cotización técnica",
    "Catálogo completo",
    "Soluciones por industria",
    "Calidad y trazabilidad",
  ],
  ru: [
    "Двухспектральные тепловизионные Ex d",
    "Взрывозащищённые корпуса",
    "Морские корпуса C5-M",
    "Кронштейны и комплекты",
    "Водородные электролизёры и шельф",
    "Нефтегазовые НПЗ",
    "Морские платформы",
    "Химическая промышленность",
    "Соответствие ATEX / IECEx / UL",
    "Руководство Zone 1 и Zone 2",
    "Технические статьи",
    "Критическая инфраструктура",
    "Запросить инженерный расчёт",
    "Полный каталог продукции",
    "Отраслевые решения",
    "Качество и прослеживаемость",
  ],
};

export function SiteFooter() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const copy = getCopy(locale);
  const linkTexts = translatedLinks[locale] ?? translatedLinks.en;
  let linkIndex = 0;

  const labels: Record<string, string> = {
    Products: copy.nav.products,
    Solutions: copy.nav.solutions,
    Compliance: copy.nav.certifications,
    Company: copy.nav.contact,
  };

  const securityLine =
    locale === "de"
      ? "TLS 1.3 verschlüsselt · Rückverfolgbare EN-10204-3.1-Dokumentation"
      : locale === "ar"
        ? "تشفير TLS 1.3 آمن · وثائق تتبع المواد EN 10204 3.1"
        : locale === "es"
          ? "Cifrado TLS 1.3 seguro · Trazabilidad documental EN 10204 3.1"
          : locale === "ru"
            ? "Шифрование TLS 1.3 · Прослеживаемость материалов EN 10204 3.1"
            : "TLS 1.3 Encrypted · EN 10204 3.1 Material Traceability";

  return (
    <footer className="cv-auto border-t border-white/[0.06] bg-zinc-950">
      <div className="container py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded border border-amber-500/30 bg-amber-500/10">
                <Shield className="h-4 w-4 text-amber-500" aria-hidden="true" />
              </div>
              <span className="font-mono text-sm font-bold tracking-widest text-zinc-100">
                <span className="text-amber-500">EX</span>PROOF
              </span>
            </Link>
            <p className="mb-5 font-mono text-xs leading-relaxed text-zinc-500">
              {companyInfo.name}
              <br />
              {companyInfo.address}
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300 transition-colors hover:text-amber-400"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-amber-500/80" aria-hidden="true" />
                <span dir="ltr">{siteConfig.links.email}</span>
              </a>
              <a
                href={siteConfig.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300 transition-colors hover:text-emerald-400"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-emerald-400/80" aria-hidden="true" />
                <span dir="ltr">WhatsApp: {siteConfig.links.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="mb-4 font-mono text-xs font-semibold tracking-widest text-zinc-300">
                {(labels[title] ?? title).toUpperCase()}
              </p>
              <ul className="space-y-2.5">
                {links.map((link) => {
                  const text = linkTexts[linkIndex++];
                  return (
                    <li key={`${title}-${link.href}-${text}`}>
                      <Link
                        href={link.href}
                        className="font-mono text-xs text-zinc-500 transition-colors hover:text-amber-500/80"
                      >
                        {text}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-600">
            <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{securityLine}</span>
          </div>
          <p className="font-mono text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} ExProof Engineering Center (100excam.com). {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
