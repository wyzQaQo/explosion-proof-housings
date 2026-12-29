"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { motion } from "motion/react";
import {
  Mail,
  MessageCircle,
  MapPin,
  Globe,
  Lock,
  Upload,
  Shield,
  CheckCircle2,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-animations";
import { SpotlightCard } from "@/components/animations/spotlight-card";
import { Button } from "@/components/ui/button";
import { CADUploadDrawer } from "@/components/cad-upload-drawer";
import { companyInfo, siteConfig } from "@/config/site";
import { FAQPageSchema, BreadcrumbListSchema } from "@/components/structured-data";
import { SEOInternalLinks } from "@/components/seo-internal-links";
import { getCopy, getFaqs } from "@/lib/localized-content";
import { getLocalizedData } from "@/lib/localized-data";

export default function ContactPage() {
  const locale = useLocale();
  const copy = getCopy(locale);
  const localizedData = getLocalizedData(locale);
  const heading = copy.page.contactTitle;
  const localizedFaqs = getFaqs(locale, "contact", localizedData.faqs.contact);
  const [cadDrawerOpen, setCadDrawerOpen] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    country: "",
    productInterest: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("company", formState.company || formState.name);
      fd.append("email", formState.email);
      fd.append("projectCountry", formState.country);
      fd.append("productName", formState.productInterest);
      fd.append("message", `${formState.name} (${formState.phone}): ${formState.message}`);
      await fetch("/api/project-submit", { method: "POST", body: fd });
    } catch {
      // Static export fallback keeps UI responsive
    }
    setIsSubmitting(false);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({
        name: "",
        email: "",
        company: "",
        phone: "",
        country: "",
        productInterest: "",
        message: "",
      });
    }, 3500);
  };

  const uiText =
    locale === "de"
      ? {
          intro: "Unser Engineering-Team antwortet innerhalb von 12 Werkstunden. Für dringende Projekte erreichen Sie uns direkt per WhatsApp unter +1 (786) 408-2951 oder per E-Mail an sales@100excam.com.",
          thanks: "Vielen Dank. Unsere Ingenieure prüfen Ihre Anforderungen und melden sich binnen 12 Werkstunden. Für dringende Rückfragen nutzen Sie bitte WhatsApp +1 (786) 408-2951.",
          fullName: "VOLLSTÄNDIGER NAME *",
          emailLabel: "GESCHÄFTLICHE E-MAIL *",
          companyLabel: "UNTERNEHMEN",
          countryLabel: "PROJEKTLAND",
          countryPh: "Wo werden die Gehäuse eingesetzt?",
          selectLine: "Produktlinie wählen",
          dualThermal: "Dual-Spektrum Wärmebild (Ex d IIC T6)",
          customCnc: "Kundenspezifische CNC-Halterungen",
          panTilt: "Ex-d Schwenk-Neige-Einheiten",
          general: "Allgemeine Projektanfrage",
          msgPh: "Bitte nennen Sie Kameramodell, Ex-Zone (z. B. Zone 1 IIC), Stückzahl und geforderte Zertifikate...",
          invalidHint: "Bitte prüfen Sie die rot markierten Pflichtfelder vor dem Absenden.",
          slaVal: "Antwort binnen 12 Werkstunden (Mo–Sa)",
          cadDesc: "Laden Sie 3D-CAD-Dateien hoch — unsere Ingenieure erstellen binnen 48 Stunden einen CNC-Adaptervorschlag. TLS-1.3-verschlüsselt und NDA-fähig.",
          tlsBadge: "256-Bit TLS-1.3-verschlüsselte Übertragung",
          browseTitle: "PRODUKTE ENTDECKEN",
          solTitle: "LÖSUNGEN & ZERTIFIZIERUNGEN",
        }
      : locale === "ar"
        ? {
            intro: "يرد فريق الهندسة خلال 12 ساعة عمل. للطلبات العاجلة تواصلوا عبر واتساب +1 (786) 408-2951 أو البريد sales@100excam.com.",
            thanks: "شكراً لتواصلكم. سيراجع فريق الهندسة متطلباتكم ويرد خلال 12 ساعة عمل. للطلبات العاجلة تواصلوا عبر واتساب +1 (786) 408-2951.",
            fullName: "الاسم الكامل *",
            emailLabel: "البريد الإلكتروني المهني *",
            companyLabel: "الشركة",
            countryLabel: "دولة المشروع",
            countryPh: "أين سيتم تركيب المعدات؟",
            selectLine: "اختر خط المنتجات",
            dualThermal: "حراري مزدوج الطيف (Ex d IIC T6)",
            customCnc: "حوامل CNC مخصصة",
            panTilt: "وحدات التحريك والإمالة Ex d",
            general: "استفسار عام",
            msgPh: "اذكر طراز الكاميرا والمنطقة الخطرة (مثل Zone 1 IIC) والكمية والشهادات المطلوبة...",
            invalidHint: "يرجى التحقق من الحقول المطلوبة المحددة باللون الأحمر قبل الإرسال.",
            slaVal: "رد هندسي خلال 12 ساعة عمل (الإثنين–السبت)",
            cadDesc: "ارفعوا ملفات CAD ثلاثية الأبعاد ليصمم مهندسونا حوامل CNC مخصصة خلال 48 ساعة عبر قناة مشفرة بـ TLS 1.3 مع جاهزية NDA.",
            tlsBadge: "قناة مشفرة 256 بت TLS 1.3",
            browseTitle: "تصفح المنتجات",
            solTitle: "الحلول والشهادات",
          }
        : locale === "es"
          ? {
              intro: "Nuestro equipo de ingeniería responde en 12 horas laborables. Para consultas urgentes, escríbanos por WhatsApp al +1 (786) 408-2951 o a sales@100excam.com.",
              thanks: "Gracias. Nuestro equipo revisará sus requisitos y responderá en 12 horas laborables. Para urgencias, contáctenos por WhatsApp en +1 (786) 408-2951.",
              fullName: "NOMBRE COMPLETO *",
              emailLabel: "CORREO CORPORATIVO *",
              companyLabel: "EMPRESA",
              countryLabel: "PAÍS DEL PROYECTO",
              countryPh: "¿Dónde se instalará el equipo?",
              selectLine: "Seleccione una línea de producto",
              dualThermal: "Térmica doble espectro (Ex d IIC T6)",
              customCnc: "Soportes CNC personalizados",
              panTilt: "Unidades pan-tilt Ex d",
              general: "Consulta general",
              msgPh: "Indique modelo de cámara, zona peligrosa (p. ej. Zone 1 IIC), cantidad y certificaciones requeridas...",
              invalidHint: "Revise los campos obligatorios marcados en rojo antes de enviar.",
              slaVal: "Respuesta en 12 horas laborables (Lun–Sáb)",
              cadDesc: "Cargue archivos CAD 3D para que nuestros ingenieros diseñen soportes CNC a medida en 48 horas. Cifrado TLS 1.3 y acuerdo NDA disponible.",
              tlsBadge: "Canal cifrado TLS 1.3 de 256 bits",
              browseTitle: "EXPLORAR PRODUCTOS",
              solTitle: "SOLUCIONES Y CERTIFICACIONES",
            }
          : locale === "ru"
            ? {
                intro: "Инженеры отвечают в течение 12 рабочих часов. По срочным проектам пишите в WhatsApp +1 (786) 408-2951 или на sales@100excam.com.",
                thanks: "Спасибо. Инженеры изучат требования и ответят в течение 12 рабочих часов. По срочным вопросам пишите в WhatsApp +1 (786) 408-2951.",
                fullName: "ПОЛНОЕ ИМЯ *",
                emailLabel: "РАБОЧАЯ ПОЧТА *",
                companyLabel: "КОМПАНИЯ",
                countryLabel: "СТРАНА ПРОЕКТА",
                countryPh: "Где будет установлено оборудование?",
                selectLine: "Выберите линейку продукции",
                dualThermal: "Двухспектральная тепловизия (Ex d IIC T6)",
                customCnc: "Индивидуальные CNC-кронштейны",
                panTilt: "Поворотно-наклонные блоки Ex d",
                general: "Общий запрос",
                msgPh: "Укажите модель камеры, класс зоны (например Zone 1 IIC), количество и требования по сертификации...",
                invalidHint: "Пожалуйста, проверьте выделенные обязательные поля перед отправкой.",
                slaVal: "Ответ за 12 рабочих часов (Пн–Сб)",
                cadDesc: "Загрузите 3D-CAD-файлы, и наши инженеры подготовят проект CNC-кронштейна за 48 часов. Шифрование TLS 1.3 и готовность к NDA.",
                tlsBadge: "Зашифрованный канал TLS 1.3 256 бит",
                browseTitle: "ПЕРЕЙТИ К ПРОДУКЦИИ",
                solTitle: "РЕШЕНИЯ И СЕРТИФИКАЦИИ",
              }
            : {
                intro: "Our engineering team responds within 12 business hours. For urgent project tenders, message WhatsApp +1 (786) 408-2951 or email sales@100excam.com.",
                thanks: "Thank you. Our engineering team will review your requirements and respond within 12 business hours. For urgent matters, message WhatsApp +1 (786) 408-2951.",
                fullName: "FULL NAME *",
                emailLabel: "WORK EMAIL *",
                companyLabel: "COMPANY",
                countryLabel: "PROJECT COUNTRY",
                countryPh: "Where will equipment be deployed?",
                selectLine: "Select a product line",
                dualThermal: "Dual-Spectrum Thermal (Ex d IIC T6)",
                customCnc: "Custom CNC Brackets",
                panTilt: "Ex d Pan-Tilt Units",
                general: "General Inquiry",
                msgPh: "Describe your camera model, hazardous zone (e.g., Zone 1 IIC hydrogen), quantity required, and target certifications...",
                invalidHint: "Please review the highlighted required fields before submitting.",
                slaVal: "12 business hours response (Mon–Sat)",
                cadDesc: "Upload your 3D CAD files and our engineers will design custom CNC brackets with a 48-hour turnaround. TLS 1.3 encrypted and NDA-ready.",
                tlsBadge: "256-bit TLS 1.3 encrypted channel",
                browseTitle: "BROWSE PRODUCTS",
                solTitle: "SOLUTIONS & CERTIFICATIONS",
              };

  return (
    <div className="min-h-screen">
      <section className="border-b border-white/[0.06] bg-zinc-950 pb-16 pt-32">
        <div className="container">
          <ScrollReveal>
            <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
              {copy.ui.contactTitle}
            </span>
            <h1 className="mt-2 font-sans text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
              {heading}
            </h1>
            <p className="mt-3 max-w-2xl font-mono text-xs leading-relaxed text-zinc-400">
              {uiText.intro}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Contact Form */}
            <ScrollReveal className="lg:col-span-3">
              <SpotlightCard className="p-8">
                <h2 className="font-mono text-sm font-bold tracking-wider text-zinc-100">
                  {copy.ui.inquiryForm}
                </h2>
                <p className="mt-1 font-mono text-[10px] text-zinc-500">
                  {copy.ui.required}
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 flex flex-col items-center gap-4 py-12 text-center"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
                      <CheckCircle2 className="h-10 w-10 text-emerald-400" />
                    </div>
                    <h3 className="font-mono text-lg font-bold tracking-wider text-zinc-100">
                      {copy.ui.inquiryReceived}
                    </h3>
                    <p className="max-w-sm font-mono text-xs leading-relaxed text-zinc-400">
                      {uiText.thanks}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="rfq-name" className="font-mono text-[10px] font-semibold tracking-wider text-zinc-400">
                          {uiText.fullName}
                        </label>
                        <input
                          id="rfq-name"
                          type="text"
                          required
                          minLength={2}
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="w-full rounded border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-amber-500/40 focus:outline-none"
                          placeholder="Alex Weber"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="rfq-email" className="font-mono text-[10px] font-semibold tracking-wider text-zinc-400">
                          {uiText.emailLabel}
                        </label>
                        <input
                          id="rfq-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full rounded border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-amber-500/40 focus:outline-none"
                          placeholder="engineering@yourcompany.com"
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="rfq-company" className="font-mono text-[10px] font-semibold tracking-wider text-zinc-400">
                          {uiText.companyLabel}
                        </label>
                        <input
                          id="rfq-company"
                          type="text"
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          className="w-full rounded border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-amber-500/40 focus:outline-none"
                          placeholder="EPC / Engineering Co."
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="rfq-phone" className="font-mono text-[10px] font-semibold tracking-wider text-zinc-400">
                          {copy.ui.phone}
                        </label>
                        <input
                          id="rfq-phone"
                          type="tel"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          className="w-full rounded border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-amber-500/40 focus:outline-none"
                          placeholder="+1 / +49 / +971 ..."
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="rfq-country" className="font-mono text-[10px] font-semibold tracking-wider text-zinc-400">
                          {uiText.countryLabel}
                        </label>
                        <input
                          id="rfq-country"
                          type="text"
                          value={formState.country}
                          onChange={(e) => setFormState({ ...formState, country: e.target.value })}
                          className="w-full rounded border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-amber-500/40 focus:outline-none"
                          placeholder={uiText.countryPh}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="rfq-product" className="font-mono text-[10px] font-semibold tracking-wider text-zinc-400">
                          {copy.ui.productInterest}
                        </label>
                        <select
                          id="rfq-product"
                          value={formState.productInterest}
                          onChange={(e) => setFormState({ ...formState, productInterest: e.target.value })}
                          className="w-full rounded border border-white/[0.08] bg-zinc-900 px-3 py-2.5 font-mono text-xs text-zinc-200 focus:border-amber-500/40 focus:outline-none"
                        >
                          <option value="">{uiText.selectLine}</option>
                          <option value="dual-spectrum-thermal">{uiText.dualThermal}</option>
                          <option value="explosion-proof">{copy.ui.cameraHousing}</option>
                          <option value="marine-grade">{copy.ui.marineGrade}</option>
                          <option value="custom-cnc">{uiText.customCnc}</option>
                          <option value="pan-tilt">{uiText.panTilt}</option>
                          <option value="general">{uiText.general}</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="rfq-message" className="font-mono text-[10px] font-semibold tracking-wider text-zinc-400">
                        {copy.ui.message} *
                      </label>
                      <textarea
                        id="rfq-message"
                        rows={4}
                        required
                        minLength={10}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full rounded border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-amber-500/40 focus:outline-none"
                        placeholder={uiText.msgPh}
                      />
                    </div>
                    <p
                      data-form-invalid-hint
                      className="hidden rounded border border-red-500/30 bg-red-500/10 px-3 py-2 font-mono text-[11px] text-red-300"
                    >
                      {uiText.invalidHint}
                    </p>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {copy.ui.submitting}
                        </>
                      ) : (
                        <>
                          <Shield className="h-4 w-4" />
                          {copy.ui.submitInquiry}
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </SpotlightCard>
            </ScrollReveal>

            {/* Contact Info Sidebar */}
            <div className="space-y-6 lg:col-span-2">
              <ScrollReveal direction="right">
                <SpotlightCard className="p-6">
                  <h3 className="mb-4 font-mono text-xs font-bold tracking-wider text-zinc-100">
                    {copy.ui.directContact}
                  </h3>
                  <div className="space-y-4">
                    <a href={`mailto:${siteConfig.links.email}`} className="group flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-500/80" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] text-zinc-500">{copy.ui.email}</p>
                        <p className="font-mono text-[11px] text-zinc-200 transition-colors group-hover:text-amber-400" dir="ltr">
                          {siteConfig.links.email}
                        </p>
                      </div>
                    </a>
                    <a
                      href={siteConfig.links.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3"
                    >
                      <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] text-zinc-500">{copy.ui.phone}</p>
                        <p className="font-mono text-[11px] text-zinc-200 transition-colors group-hover:text-emerald-400" dir="ltr">
                          {siteConfig.links.whatsappDisplay}
                        </p>
                      </div>
                    </a>
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500/60" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] text-zinc-500">{copy.ui.address}</p>
                        <p className="font-mono text-[10px] leading-relaxed text-zinc-400">
                          {companyInfo.address}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-amber-500/60" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] text-zinc-500">{copy.ui.workingHours}</p>
                        <p className="font-mono text-[11px] text-zinc-300">{uiText.slaVal}</p>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>

              {/* CAD Upload CTA */}
              <ScrollReveal direction="right" delay={0.1}>
                <button
                  type="button"
                  className="w-full text-start"
                  onClick={() => setCadDrawerOpen(true)}
                >
                  <SpotlightCard className="p-6 transition-colors hover:border-amber-500/30">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/10 bg-amber-500/[0.03]">
                        <Upload className="h-5 w-5 text-amber-500" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-mono text-xs font-bold tracking-wider text-zinc-100">
                          {copy.ui.secureUpload}
                        </h3>
                        <p className="font-mono text-[9px] text-zinc-500">
                          .STEP .STP .DWG .DXF .IGES
                        </p>
                      </div>
                    </div>
                    <p className="font-mono text-[10px] leading-relaxed text-zinc-400">
                      {uiText.cadDesc}
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <Lock className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      <span className="font-mono text-[9px] text-emerald-400">
                        {uiText.tlsBadge}
                      </span>
                    </div>
                  </SpotlightCard>
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FAQ + SEO ==================== */}
      <section className="cv-auto border-t border-white/[0.06] py-16">
        <div className="container">
          <FAQPageSchema faqs={localizedFaqs} />
          <BreadcrumbListSchema
            items={[
              { name: copy.ui.homeBreadcrumb, url: `${siteConfig.url}/${locale}` },
              { name: copy.page.contactLabel, url: `${siteConfig.url}/${locale}/contact` },
            ]}
          />

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-8 font-sans text-2xl font-bold tracking-tight text-zinc-100">
                {copy.faqTitle.contact}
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
                title={uiText.browseTitle}
                links={[
                  { href: "/products", text: "Full Product Catalog — Explosion-Proof & Dual-Spectrum Thermal Camera Housings" },
                  { href: "/products/exh2-dual-thermal-ptz", text: "EXH2-DualThermal-PTZ — Hydrogen Electrolyzer Ex d IIC T6 Dual-Spectrum PTZ" },
                  { href: "/products/exh2-thermal-fixed-316l", text: "EXH2-ThermalFixed-316L — Compact Fixed Germanium Thermal Ex d IIC Housing" },
                  { href: "/products/exptz-316l-pro", text: "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified Camera Housing" },
                ]}
              />
              <SEOInternalLinks
                title={uiText.solTitle}
                links={[
                  { href: "/solutions/hydrogen-electrolyzer", text: "Hydrogen Electrolyzer & Offshore Thermal — Ex d IIC T6 Dual-Spectrum Guide" },
                  { href: "/solutions/oil-gas", text: "Oil & Gas Refinery Zone 1 Surveillance — ATEX Certified" },
                  { href: "/solutions/marine-offshore", text: "Offshore Platform Marine-Grade Enclosures — C5-M Corrosion Rated" },
                  { href: "/certifications", text: "Full Certification Documentation — ATEX/IECEx/UL/ISO — Download Compliance Package" },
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
