"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Shield, Mail, Phone, Globe, Lock } from "lucide-react";
import { companyInfo, navItems } from "@/config/site";
import { useLocale } from "next-intl";
import { getCopy } from "@/lib/localized-content";

const footerLinks = {
  Products: [
    { label: "Explosion-Proof Housings", href: "/products" },
    { label: "Marine-Grade Enclosures", href: "/products?cat=marine" },
    { label: "Custom CNC Solutions", href: "/contact" },
    { label: "PTZ Adaptation Kits", href: "/products?cat=adaptation" },
  ],
  Solutions: [
    { label: "Oil & Gas Refinery", href: "/solutions/oil-gas" },
    { label: "Marine & Offshore", href: "/solutions/marine-offshore" },
    { label: "Border Security", href: "/solutions/border-security" },
    { label: "Chemical Processing", href: "/solutions/chemical" },
  ],
  Compliance: [
    { label: "ATEX Certification", href: "/certifications" },
    { label: "IECEx Standards", href: "/certifications" },
    { label: "UL 1203 Listing", href: "/certifications" },
    { label: "ISO Quality System", href: "/certifications" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "CAD Upload", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};

const translatedLinks = {
  en: ["Explosion-Proof Housings", "Marine-Grade Enclosures", "Custom CNC Solutions", "PTZ Adaptation Kits", "Oil & Gas Refinery", "Marine & Offshore", "Border Security", "Chemical Processing", "ATEX Certification", "IECEx Standards", "UL 1203 Listing", "ISO Quality System", "About Us", "Contact", "CAD Upload", "Privacy Policy"],
  ar: ["أغلفة مقاومة للانفجار", "أغلفة بحرية", "حلول CNC مخصصة", "أطقم تكييف PTZ", "مصفاة النفط والغاز", "المنصات البحرية", "أمن الحدود", "المعالجة الكيميائية", "شهادة ATEX", "معايير IECEx", "إدراج UL 1203", "نظام جودة ISO", "من نحن", "اتصل بنا", "رفع CAD", "سياسة الخصوصية"],
  es: ["Carcasas antideflagrantes", "Carcasas marinas", "Soluciones CNC personalizadas", "Kits de adaptación PTZ", "Refinería de petróleo y gas", "Marino y offshore", "Seguridad fronteriza", "Procesamiento químico", "Certificación ATEX", "Normas IECEx", "Listado UL 1203", "Sistema de calidad ISO", "Sobre nosotros", "Contacto", "Carga CAD", "Política de privacidad"],
  ru: ["Взрывозащищённые корпуса", "Морские корпуса", "Индивидуальные CNC-решения", "Комплекты адаптации PTZ", "Нефтегазовый НПЗ", "Морские платформы", "Охрана границ", "Химическое производство", "Сертификация ATEX", "Стандарты IECEx", "Сертификация UL 1203", "Система качества ISO", "О компании", "Контакты", "Загрузка CAD", "Политика конфиденциальности"],
} as const;

export function SiteFooter() {
  const t = useTranslations('footer');
  const copy = getCopy(useLocale());
  const locale = useLocale() as keyof typeof translatedLinks;
  let linkIndex = 0;
  const labels = { Products: copy.nav.products, Solutions: copy.nav.solutions, Compliance: copy.nav.certifications, Company: copy.nav.contact };
  return (
    <footer className="border-t border-white/[0.06] bg-zinc-950">
      <div className="container py-16">
        {/* Top Row */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded border border-amber-500/30 bg-amber-500/10">
                <Shield className="h-4 w-4 text-amber-500" />
              </div>
              <span className="font-mono text-sm font-bold tracking-widest text-zinc-100">
                <span className="text-amber-500">EX</span>PROOF
              </span>
            </Link>
            <p className="mb-6 font-mono text-xs leading-relaxed text-zinc-500">
              {companyInfo.name}
              <br />
              {companyInfo.address}
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${companyInfo.email || "sales@100excam.com"}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-300"
              >
                <Mail className="h-3 w-3 text-amber-500/60" />
                sales@100excam.com
              </a>
              <a
                href={`tel:${companyInfo.phone || "+8675588886688"}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-300"
              >
                <Phone className="h-3 w-3 text-amber-500/60" />
                +86-755-8888-6688
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              {/* Column labels, not document sections — as <h2> these put
                  "PRODUCTS / SOLUTIONS / COMPLIANCE" into the outline of every
                  page, seven extra H2s on each product page. */}
              <p className="mb-4 font-mono text-xs font-semibold tracking-widest text-zinc-300">
                {(labels[title as keyof typeof labels] ?? title).toUpperCase()}
              </p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-mono text-xs text-zinc-500 transition-colors hover:text-amber-500/80"
                    >
                      {translatedLinks[locale][linkIndex++]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

        {/* Bottom Row */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-600">
            <Lock className="h-3 w-3" />
            <span>{locale === "ar" ? "تشفير TLS 1.3 آمن · بنية متوافقة مع ISO 27001" : locale === "es" ? "Cifrado TLS 1.3 seguro · Infraestructura conforme a ISO 27001" : locale === "ru" ? "Безопасное шифрование TLS 1.3 · Инфраструктура ISO 27001" : "Secure TLS 1.3 Encrypted · ISO 27001 Compliant Infrastructure"}</span>
          </div>
          <p className="font-mono text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} ExProof Engineering Center. {t('rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
