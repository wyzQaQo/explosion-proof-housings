"use client";

import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Mail, MessageCircle, ShieldCheck, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

const LABELS: Record<
  string,
  {
    trigger: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    waLabel: string;
    waHint: string;
    rfqCta: string;
    close: string;
  }
> = {
  en: {
    trigger: "Quick RFQ",
    title: "Direct Engineering Desk",
    subtitle: "ATEX / IECEx Ex d IIC T6 housing selection & dual-spectrum thermal specs within 12 business hours.",
    emailLabel: "Engineering Email",
    waLabel: "WhatsApp Direct",
    waHint: "Instant technical response",
    rfqCta: "Open Full RFQ & CAD Form",
    close: "Close quick inquiry panel",
  },
  de: {
    trigger: "Schnellanfrage",
    title: "Direkter Engineering-Kontakt",
    subtitle: "ATEX-/IECEx-Ex-d-IIC-T6-Auslegung & Dual-Spektrum-Wärmebildgehäuse — Antwort binnen 12 Werkstunden.",
    emailLabel: "Engineering-E-Mail",
    waLabel: "WhatsApp Direkt",
    waHint: "Schnelle technische Auskunft",
    rfqCta: "Zum vollständigen RFQ- & CAD-Formular",
    close: "Schnellanfrage schließen",
  },
  ar: {
    trigger: "طلب عرض سريع",
    title: "مكتب الهندسة المباشر",
    subtitle: "اختيار أغلفة Ex d IIC T6 المعتمدة وفق ATEX/IECEx وحلول التصوير الحراري مزدوج الطيف خلال 12 ساعة عمل.",
    emailLabel: "البريد الهندسي",
    waLabel: "واتساب مباشر",
    waHint: "استجابة فنية فورية",
    rfqCta: "فتح نموذج RFQ ورفع ملفات CAD",
    close: "إغلاق نافذة الاستفسار السريع",
  },
  es: {
    trigger: "Cotización rápida",
    title: "Contacto directo de ingeniería",
    subtitle: "Selección de carcasas ATEX/IECEx Ex d IIC T6 y térmica de doble espectro en 12 horas laborables.",
    emailLabel: "Correo de ingeniería",
    waLabel: "WhatsApp directo",
    waHint: "Respuesta técnica inmediata",
    rfqCta: "Abrir formulario completo RFQ y CAD",
    close: "Cerrar panel de consulta rápida",
  },
  ru: {
    trigger: "Быстрый запрос",
    title: "Прямая связь с инженерами",
    subtitle: "Подбор корпусов ATEX/IECEx Ex d IIC T6 и двухспектральных тепловизионных систем за 12 рабочих часов.",
    emailLabel: "Почта инженеров",
    waLabel: "WhatsApp напрямую",
    waHint: "Оперативный технический ответ",
    rfqCta: "Открыть полную форму RFQ и CAD",
    close: "Закрыть панель быстрого запроса",
  },
};

export function QuickInquiryPopover() {
  const locale = useLocale();
  const copy = LABELS[locale] ?? LABELS.en;
  const popoverId = "exproof-quick-inquiry-popover";

  return (
    <>
      <button
        type="button"
        {...({ popoverTarget: popoverId, popoverTargetAction: "toggle" } as Record<string, string>)}
        className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-zinc-950/95 px-4 py-3 font-mono text-xs font-semibold tracking-wider text-amber-400 shadow-lg shadow-black/50 backdrop-blur-xl transition-all hover:border-amber-400 hover:bg-amber-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
      >
        <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
        <span>{copy.trigger}</span>
      </button>

      <div
        id={popoverId}
        {...({ popover: "auto" } as Record<string, string>)}
        className="quick-inquiry-popover fixed z-50 w-[min(22rem,calc(100vw-2.5rem))] rounded-xl border border-white/10 bg-zinc-950/95 p-5 text-zinc-100 shadow-2xl shadow-black/70 backdrop-blur-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10">
              <ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-zinc-100">
                {copy.title}
              </p>
              <p className="font-mono text-[10px] text-amber-500/90">100excam.com</p>
            </div>
          </div>
          <button
            type="button"
            {...({ popoverTarget: popoverId, popoverTargetAction: "hide" } as Record<string, string>)}
            aria-label={copy.close}
            className="flex h-7 w-7 items-center justify-center rounded border border-white/10 text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 font-mono text-[11px] leading-relaxed text-zinc-400">
          {copy.subtitle}
        </p>

        <div className="mt-4 space-y-2.5">
          <a
            href={siteConfig.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/15"
          >
            <span className="flex items-center gap-2.5">
              <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="font-mono text-[10px] text-emerald-300/80">
                  {copy.waLabel} · {copy.waHint}
                </span>
                <span className="font-mono text-xs font-bold text-zinc-100" dir="ltr">
                  {siteConfig.links.whatsappDisplay}
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${siteConfig.links.email}`}
            className="flex items-center justify-between gap-3 rounded-lg border border-amber-500/25 bg-amber-500/5 px-3.5 py-2.5 transition-colors hover:border-amber-400/50 hover:bg-amber-500/10"
          >
            <span className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="font-mono text-[10px] text-zinc-400">{copy.emailLabel}</span>
                <span className="font-mono text-xs font-bold text-zinc-100" dir="ltr">
                  {siteConfig.links.email}
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          </a>
        </div>

        <Link
          href="/contact"
          className="mt-3 flex w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] font-semibold tracking-wider text-zinc-200 transition-colors hover:border-amber-500/40 hover:text-amber-400"
        >
          {copy.rfqCta}
        </Link>
      </div>
    </>
  );
}
