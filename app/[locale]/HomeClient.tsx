"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Shield,
  Flame,
  Anchor,
  Beaker,
  HardDrive,
  ArrowRight,
  ChevronRight,
  Building2,
  Globe,
  Lightbulb,
  Box,
  Cable,
  Zap,
  MapPin,
  Factory,
  Waves,
  ShoppingCart,
} from "lucide-react";
import { IndustrialParticles } from "@/components/animations/industrial-particles";
import { ScrollReveal, CountUp } from "@/components/animations/scroll-animations";
import { SpotlightCard, GlareHover } from "@/components/animations/spotlight-card";
import { CADUploadDrawer } from "@/components/cad-upload-drawer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import products from "@/data/products.json";
import solutions from "@/data/solutions.json";
import faqs from "@/data/faqs.json";
import { FAQPageSchema, BreadcrumbListSchema } from "@/components/structured-data";
import { SEOInternalLinks } from "@/components/seo-internal-links";
import { siteConfig } from "@/config/site";
import { useLocale } from "next-intl";
import { getCopy, getFaqs } from "@/lib/localized-content";
import { getLocalizedData } from "@/lib/localized-data";

const iconMap: Record<string, React.ElementType> = {
  flame: Flame,
  anchor: Anchor,
  shield: Shield,
  beaker: Beaker,
};

const productCategories = [
  {
    name: "Explosion-Proof Camera Housing",
    slug: "explosion-proof",
    icon: Shield,
    description: "ATEX/IECEx-certified 316L stainless steel PTZ & fixed enclosures for Zone 1/2 hazardous area surveillance.",
    itemCount: products.filter((p) => p.category === "explosion-proof").length,
  },
  {
    name: "Explosion-Proof Light",
    slug: "explosion-proof-light",
    icon: Lightbulb,
    description: "High-output LED floodlights & compact luminaires with ATEX certification for process area illumination.",
    itemCount: products.filter((p) => p.category === "explosion-proof-light").length,
  },
  {
    name: "Junction Box",
    slug: "junction-box",
    icon: Box,
    description: "Ex e/Ex d certified terminal enclosures for hazardous area power distribution & signal marshalling.",
    itemCount: products.filter((p) => p.category === "junction-box").length,
  },
  {
    name: "Cable Gland",
    slug: "cable-gland",
    icon: Cable,
    description: "Precision-machined 316L/304 SS barrier glands with dual Ex d/Ex e certification & full PMI traceability.",
    itemCount: products.filter((p) => p.category === "cable-gland").length,
  },
];

const markets = [
  {
    region: "Middle East",
    icon: Globe,
    countries: "UAE · Saudi Arabia · Qatar · Oman · Kuwait",
    highlights: ["ADNOC approved vendor", "Aramco 9COM compliant", "Dubai stock warehouse", "GCC local currency billing"],
    color: "from-amber-500/10 to-amber-500/0",
  },
  {
    region: "United States",
    icon: Shield,
    countries: "Texas · Louisiana · California · Gulf Coast",
    highlights: ["UL 1203 listed products", "NDAA Section 889 compliant", "Houston-area logistics hub", "FOB Gulf Port shipping"],
    color: "from-blue-500/10 to-blue-500/0",
  },
  {
    region: "Africa",
    icon: MapPin,
    countries: "Nigeria · Angola · Egypt · Mozambique · South Africa",
    highlights: ["Lagos bonded warehouse", "SONCAP certified", "Local freight forwarding", "Mombasa/Durban port routes"],
    color: "from-emerald-500/10 to-emerald-500/0",
  },
];

const customerSegments = [
  {
    name: "Oil Field",
    icon: Zap,
    description: "Upstream drilling & production facilities requiring Zone 1 certified electrical equipment. Our products serve desert rigs, gas injection stations, and wellhead monitoring systems across the Middle East and North Africa.",
    painPoints: ["Extreme 55°C+ ambient temperatures", "Sand/dust abrasion in desert deployments", "H₂S sour gas corrosion attack", "Remote maintenance logistics"],
    keyProducts: ["EXPTZ-316L Pro", "EXJB-316L 6-Way", "EXCG-316L M25"],
  },
  {
    name: "LNG",
    icon: Waves,
    description: "Liquefied natural gas processing trains, cryogenic storage tanks, and marine loading arms. Equipment must function reliably at cryogenic temperatures while maintaining Ex certification for methane-rich atmospheres.",
    painPoints: ["Cryogenic resilience (-162°C LNG contact)", "Methane gas group IIC ignition prevention", "Marine salt atmosphere on loading jetties", "SIL-rated safety instrument integration"],
    keyProducts: ["EXPTZ-316L Pro", "MarinePro SS304", "EXJB-SS304 4-Way"],
  },
  {
    name: "Chemical Plant",
    icon: Factory,
    description: "Downstream petrochemical crackers, polymerization reactors, and specialty chemical batch plants. Aggressive chemical vapors demand superior material selection — standard industrial equipment fails within months.",
    painPoints: ["HCl, Cl₂, SO₂ aggressive vapor corrosion", "CIP/SIP high-pressure chemical washdown", "Explosive dust atmospheres (Zone 21/22)", "FFKM elastomer sealing requirements"],
    keyProducts: ["EXPTZ-316L Pro", "EXLight LED-100W", "EXCG-316L M25"],
  },
];

export default function HomePage() {
  const locale = useLocale();
  const copy = getCopy(locale);
  const categoryTranslations: Record<string, [string, string]> = {
    ar: ["غلاف كاميرا مقاوم للانفجار", "أغلفة PTZ وثابتة من 316L معتمدة ATEX/IECEx للمراقبة في المناطق الخطرة Zone 1/2."],
    es: ["Carcasa de cámara a prueba de explosión", "Carcasas PTZ y fijas de acero 316L certificadas ATEX/IECEx para vigilancia en áreas peligrosas Zone 1/2."],
    ru: ["Взрывозащищённый корпус камеры", "Корпуса PTZ и фиксированных камер из 316L с сертификацией ATEX/IECEx для наблюдения в опасных зонах Zone 1/2."],
  };
  const localizedCategories = productCategories.map((category, index) => {
    const translations: Record<string, [string, string][]> = {
      ar: [categoryTranslations.ar, ["مصباح مقاوم للانفجار", "كشافات LED عالية الخرج ومصابيح مدمجة معتمدة ATEX لإضاءة مناطق العمليات."], ["صندوق توصيل", "صناديق أطراف معتمدة Ex e/Ex d لتوزيع الطاقة وتجميع الإشارات في المناطق الخطرة."], ["مُدخل كبل", "مداخل حاجزية دقيقة من 316L/304 مع اعتماد مزدوج Ex d/Ex e وتتبع PMI كامل."]],
      es: [categoryTranslations.es, ["Luminaria a prueba de explosión", "Proyectores LED de alto rendimiento y luminarias compactas con certificación ATEX para áreas de proceso."], ["Caja de conexiones", "Cajas de terminales certificadas Ex e/Ex d para distribución de energía y señales en áreas peligrosas."], ["Prensaestopas de cable", "Prensaestopas barrera mecanizados en 316L/304 con certificación doble Ex d/Ex e y trazabilidad PMI completa."]],
      ru: [categoryTranslations.ru, ["Взрывозащищённый светильник", "Мощные LED-прожекторы и компактные светильники с сертификацией ATEX для технологических зон."], ["Соединительная коробка", "Клеммные коробки Ex e/Ex d для распределения питания и сигналов в опасных зонах."], ["Кабельный ввод", "Прецизионные барьерные вводы 316L/304 с двойной сертификацией Ex d/Ex e и полной PMI-прослеживаемостью."]],
    };
    const translated = translations[locale]?.[index];
    return translated ? { ...category, name: translated[0], description: translated[1] } : category;
  });
  const localizedMarkets = locale === "ar"
    ? [{ region: "الشرق الأوسط", countries: "الإمارات · السعودية · قطر · عُمان · الكويت", highlights: ["مورد معتمد لدى ADNOC", "متوافق مع Aramco 9COM", "مخزن دبي", "فوترة بالعملة المحلية الخليجية"] }, { region: "الولايات المتحدة", countries: "تكساس · لويزيانا · كاليفورنيا · ساحل الخليج", highlights: ["منتجات مدرجة UL 1203", "متوافق مع NDAA Section 889", "مركز لوجستي قرب هيوستن", "شحن FOB من ميناء الخليج"] }, { region: "أفريقيا", countries: "نيجيريا · أنغولا · مصر · موزمبيق · جنوب أفريقيا", highlights: ["مخزن لاغوس الجمركي", "معتمد SONCAP", "شحن محلي", "مسارات موانئ مومباسا/ديربان"] }]
    : locale === "es"
      ? [{ region: "Oriente Medio", countries: "EAU · Arabia Saudí · Qatar · Omán · Kuwait", highlights: ["Proveedor aprobado por ADNOC", "Conforme con Aramco 9COM", "Almacén en Dubái", "Facturación en moneda GCC"] }, { region: "Estados Unidos", countries: "Texas · Luisiana · California · Costa del Golfo", highlights: ["Productos listados UL 1203", "Conforme con NDAA Section 889", "Centro logístico de Houston", "Envío FOB desde puerto del Golfo"] }, { region: "África", countries: "Nigeria · Angola · Egipto · Mozambique · Sudáfrica", highlights: ["Almacén aduanero de Lagos", "Certificado SONCAP", "Transporte local", "Rutas portuarias Mombasa/Durban"] }]
      : locale === "ru"
        ? [{ region: "Ближний Восток", countries: "ОАЭ · Саудовская Аравия · Катар · Оман · Кувейт", highlights: ["Одобрено ADNOC", "Соответствие Aramco 9COM", "Склад в Дубае", "Расчёты в валюте GCC"] }, { region: "США", countries: "Техас · Луизиана · Калифорния · побережье Мексиканского залива", highlights: ["Изделия UL 1203", "Соответствие NDAA Section 889", "Логистический узел Хьюстона", "Отгрузка FOB из порта залива"] }, { region: "Африка", countries: "Нигерия · Ангола · Египет · Мозамбик · ЮАР", highlights: ["Таможенный склад Лагоса", "Сертификация SONCAP", "Местная экспедиция", "Порты Момбаса/Дурбан"] }]
        : markets;
  const marketData = markets.map((market, index) => ({ ...market, ...(localizedMarkets[index] ?? {}) }));
  const segmentTranslations: Record<string, { name: string; description: string; painPoints: string[] }[]> = {
    ar: [
      { name: "حقول النفط", description: "منشآت الحفر والإنتاج التي تتطلب معدات كهربائية معتمدة للمناطق Zone 1. تخدم منتجاتنا منصات الصحراء ومحطات حقن الغاز وأنظمة مراقبة رؤوس الآبار في الشرق الأوسط وشمال أفريقيا.", painPoints: ["درجات حرارة محيطة قصوى تتجاوز 55°C", "تآكل الرمال والغبار في المواقع الصحراوية", "تآكل الغاز الحمضي H₂S", "لوجستيات الصيانة عن بُعد"] },
      { name: "LNG", description: "قطارات معالجة الغاز الطبيعي المسال وخزانات التخزين المبردة وأذرع التحميل البحرية. يجب أن تعمل المعدات في درجات الحرارة المبردة وتحافظ على اعتماد Ex في أجواء غنية بالميثان.", painPoints: ["تحمل مبرد حتى ملامسة LNG عند -162°C", "منع اشتعال غاز الميثان من المجموعة IIC", "أجواء ملحية بحرية عند أرصفة التحميل", "دمج أجهزة السلامة المصنفة SIL"] },
      { name: "المصانع الكيميائية", description: "وحدات التكسير البتروكيميائي ومفاعلات البلمرة ومصانع المواد الكيميائية المتخصصة. تتطلب الأبخرة الكيميائية العدوانية اختياراً متفوقاً للمواد، إذ تفشل المعدات الصناعية القياسية خلال أشهر.", painPoints: ["تآكل الأبخرة العدوانية HCl وCl₂ وSO₂", "غسل كيميائي عالي الضغط CIP/SIP", "أجواء الغبار القابل للانفجار Zone 21/22", "متطلبات إحكام مطاط FFKM"] },
    ],
    es: [
      { name: "Campos petrolíferos", description: "Instalaciones de perforación y producción que requieren equipos eléctricos certificados para Zone 1. Nuestros productos sirven a equipos desérticos, estaciones de inyección de gas y sistemas de monitorización de cabezales en Oriente Medio y el norte de África.", painPoints: ["Temperaturas ambiente extremas superiores a 55°C", "Abrasión de arena y polvo en el desierto", "Corrosión por gas ácido H₂S", "Logística de mantenimiento remoto"] },
      { name: "LNG", description: "Trenes de proceso de gas natural licuado, tanques criogénicos y brazos de carga marina. El equipo debe funcionar a temperaturas criogénicas y mantener la certificación Ex en atmósferas ricas en metano.", painPoints: ["Resistencia criogénica al contacto con LNG a -162°C", "Prevención de ignición del gas metano grupo IIC", "Atmósfera salina marina en muelles de carga", "Integración de seguridad con clasificación SIL"] },
      { name: "Plantas químicas", description: "Crackers petroquímicos, reactores de polimerización y plantas de lotes químicos especiales. Los vapores agresivos exigen una selección superior de materiales: los equipos industriales estándar fallan en meses.", painPoints: ["Corrosión por vapores agresivos HCl, Cl₂ y SO₂", "Lavado químico CIP/SIP de alta presión", "Atmósferas de polvo explosivo Zone 21/22", "Juntas elastoméricas FFKM"] },
    ],
    ru: [
      { name: "Нефтяные месторождения", description: "Буровые и добывающие объекты, которым требуется сертифицированное для Zone 1 электрооборудование. Наши изделия работают на пустынных установках, станциях закачки газа и системах контроля устья скважин на Ближнем Востоке и в Северной Африке.", painPoints: ["Экстремальная температура выше 55°C", "Абразивное воздействие песка и пыли в пустыне", "Коррозия от кислого газа H₂S", "Логистика удалённого обслуживания"] },
      { name: "LNG", description: "Установки сжижения природного газа, криогенные резервуары и морские погрузочные рукава. Оборудование должно работать при криогенных температурах и сохранять Ex-сертификацию в атмосфере, богатой метаном.", painPoints: ["Криогенная стойкость при контакте с LNG до -162°C", "Предотвращение воспламенения метана группы IIC", "Морская соляная атмосфера на погрузочных причалах", "Интеграция устройств безопасности SIL"] },
      { name: "Химические заводы", description: "Нефтехимические крекинг-установки, реакторы полимеризации и производства специальных химикатов. Агрессивные пары требуют правильного выбора материалов: стандартное промышленное оборудование выходит из строя за несколько месяцев.", painPoints: ["Коррозия от агрессивных паров HCl, Cl₂ и SO₂", "Химическая мойка CIP/SIP высокого давления", "Взрывоопасная пыль Zone 21/22", "Уплотнения из эластомера FFKM"] },
    ],
  };
  const localizedSegments = customerSegments.map((segment, index) => ({ ...segment, ...(segmentTranslations[locale]?.[index] ?? {}) }));
  const stats = [
    { label: copy.ui.certifiedProductsStat, value: 24, suffix: "+" },
    { label: copy.ui.countriesStat, value: 47, suffix: "+" },
    { label: copy.ui.engineersStat, value: 200, suffix: "+" },
    { label: copy.ui.rdStat, value: 14, suffix: "" },
  ];
  const localizedData = getLocalizedData(locale);
  const localizedFaqs = getFaqs(locale, "homepage", localizedData.faqs.homepage);
  const [cadDrawerOpen, setCadDrawerOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  return (
    <div className="relative">
      {/* ==================== HERO ==================== */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <IndustrialParticles />
        <div className="absolute inset-0 -z-10 industrial-grid opacity-30" />
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[600px] w-[600px] rounded-full bg-amber-500/[0.03] blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-1/3 h-[500px] w-[500px] rounded-full bg-zinc-400/[0.02] blur-[100px]" />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="container relative z-10 py-32"
        >
          <div className="mx-auto max-w-5xl">
            <ScrollReveal delay={0.1}>
              <div className="mb-8 flex justify-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-4 py-1.5">
                  <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-amber-500">
                    {locale === "ar" ? "ATEX · IECEx · UL معتمد — مورد للنفط والغاز وLNG والكيماويات" : locale === "es" ? "ATEX · IECEx · UL CERTIFICADO — PROVEEDOR DE PETRÓLEO · LNG · QUÍMICA" : locale === "ru" ? "ATEX · IECEx · UL СЕРТИФИЦИРОВАНО — НЕФТЕГАЗ · LNG · ХИМИЯ" : "ATEX · IECEx · UL CERTIFIED — SUPPLIER TO OIL FIELD · LNG · CHEMICAL"}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h1 className="text-center font-sans text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                <span className="text-zinc-100">{locale === "ar" ? "غلاف كاميرا مقاوم للانفجار" : locale === "es" ? "Carcasa de cámara a prueba de explosión" : locale === "ru" ? "Взрывозащищённый корпус камеры" : "Explosion-Proof Camera Housing"}</span>{" "}
                <br />
                <span className="text-gradient-amber">{locale === "ar" ? "مصنع وحلول للمناطق الخطرة" : locale === "es" ? "Fabricante y soluciones para áreas peligrosas" : locale === "ru" ? "Производитель и решения для опасных зон" : "Manufacturer & Hazardous Area Solutions"}</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <p className="mx-auto mt-8 max-w-2xl text-center font-mono text-sm leading-relaxed text-zinc-400">
                {locale === "ar" ? "شريك معتمد واحد لحزمة المعدات الكهربائية الكاملة للمناطق الخطرة، من الأغلفة والمصابيح وصناديق التوصيل إلى مداخل الكبل، مع تتبع كامل للمواد وجاهزية لمشاريع EPC في الشرق الأوسط والولايات المتحدة وأفريقيا." : locale === "es" ? "Un socio certificado para todo su paquete eléctrico de área peligrosa: carcasas, proyectores LED, cajas y prensaestopas ATEX/IECEx desde un único centro de ingeniería, listo para proyectos EPC en Oriente Medio, EE. UU. y África." : locale === "ru" ? "Один сертифицированный партнёр для полного электрического комплекта опасной зоны: корпуса, LED-светильники, коробки и кабельные вводы ATEX/IECEx из одного инженерного центра, готовые к EPC-проектам на Ближнем Востоке, в США и Африке." : "One certified partner for your entire hazardous-area electrical package: camera housings, LED floodlights, junction boxes and cable glands, all ATEX/IECEx certified from one engineering center with full material traceability."}
              </p>
            </ScrollReveal>

            {/* 4 Pillar Quick Links */}
            <ScrollReveal delay={0.5}>
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {localizedCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products?cat=${cat.slug}`}
                    className="group flex flex-col items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.01] p-4 transition-all hover:border-amber-500/20 hover:bg-amber-500/[0.03]"
                  >
                    <cat.icon className="h-5 w-5 text-zinc-600 transition-colors group-hover:text-amber-500" />
                    <span className="font-mono text-[9px] font-semibold tracking-wider text-zinc-500 transition-colors group-hover:text-zinc-300">
                      {cat.name.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </Link>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.6}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/products">
                  <Button size="lg" className="gap-2">
                    <Shield className="h-4 w-4" />
                    {copy.ui.viewAllProducts}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2"
                  onClick={() => setCadDrawerOpen(true)}
                >
                  <HardDrive className="h-4 w-4" />
                  {copy.ui.submitCad}
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.8}>
              <div className="mt-20 grid grid-cols-2 gap-8 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-mono text-3xl font-bold tracking-tight text-amber-500 sm:text-4xl">
                      <CountUp to={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="mt-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-zinc-500">
                      {stat.label.toUpperCase()}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent" />
      </section>

      {/* ==================== PRODUCT CATEGORIES OVERVIEW ==================== */}
      <section className="relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                {locale === "ar" ? "حل متكامل للمناطق الخطرة" : locale === "es" ? "SOLUCIÓN COMPLETA PARA ÁREAS PELIGROSAS" : locale === "ru" ? "ПОЛНОЕ РЕШЕНИЕ ДЛЯ ОПАСНЫХ ЗОН" : "COMPLETE HAZARDOUS AREA SOLUTION"}
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                  {locale === "ar" ? "أربعة خطوط منتجات. شريك معتمد واحد." : locale === "es" ? "Cuatro líneas de producto. Un socio certificado." : locale === "ru" ? "Четыре направления. Один сертифицированный партнёр." : "Four Product Lines. One Certified Partner."}
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-500">
                {locale === "ar" ? "توقفوا عن تنسيق أربعة موردين منفصلين. احصلوا على حزمة الكهرباء الكاملة للمناطق الخطرة — الأغلفة والمصابيح وصناديق التوصيل ومداخل الكبل — من مصنع واحد مع وثائق اعتماد موحدة وأسعار خصم للكميات." : locale === "es" ? "Deje de coordinar cuatro proveedores. Obtenga toda su instalación eléctrica para áreas peligrosas — carcasas, luces, cajas y prensaestopas — de un solo fabricante con documentación unificada y precios por volumen." : locale === "ru" ? "Не координируйте работу четырёх поставщиков. Получите полный комплект электрооборудования опасной зоны — корпуса, светильники, коробки и кабельные вводы — от одного производителя с едиными документами и скидками за объём." : "Stop coordinating four separate vendors. Get your entire hazardous area electrical package — camera housings, lights, junction boxes, and cable glands — from a single manufacturer with unified certification documentation and volume discount pricing."}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-8 lg:grid-cols-4">
            {localizedCategories.map((cat, i) => (
              <ScrollReveal key={cat.slug} delay={i * 0.1}>
                <Link href={`/products?cat=${cat.slug}`}>
                  <SpotlightCard className="group h-full p-6 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/10 bg-amber-500/[0.03]">
                      <cat.icon className="h-8 w-8 text-amber-500/70 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100 transition-colors group-hover:text-amber-500">
                      {cat.name}
                    </h3>
                    <p className="mt-2 font-mono text-[10px] leading-relaxed text-zinc-500">
                      {cat.description}
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-500">
                        {cat.itemCount} {copy.ui.models}
                      </span>
                      <ArrowRight className="h-3 w-3 text-amber-500/50 opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  </SpotlightCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ==================== FEATURED PRODUCTS ==================== */}
      <section className="relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12 flex items-end justify-between">
              <div>
                <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                  {locale === "ar" ? "منتجات مميزة" : locale === "es" ? "PRODUCTOS DESTACADOS" : locale === "ru" ? "РЕКОМЕНДУЕМЫЕ ИЗДЕЛИЯ" : "FEATURED PRODUCTS"}
                </span>
                <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                  {locale === "ar" ? "حزمة كهربائية من مورد واحد" : locale === "es" ? "Paquete eléctrico de un proveedor" : locale === "ru" ? "Электрический комплект от одного поставщика" : "One-Vendor Electrical Package"}
                </h2>
                <p className="mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-500">
                  {locale === "ar" ? "غلاف كاميرا ومصباح LED وصندوق توصيل ومدخل كبل — جميعها معتمدة وفق ATEX/IECEx وتتبع المواد من مركز هندسي واحد." : locale === "es" ? "Carcasa, luz LED, caja de conexiones y prensaestopas, todos certificados ATEX/IECEx y enviados con trazabilidad completa desde un único centro de ingeniería." : locale === "ru" ? "Корпус камеры, LED-светильник, соединительная коробка и кабельный ввод — всё сертифицировано ATEX/IECEx и поставляется с полной прослеживаемостью материалов из одного инженерного центра." : "Camera housing, LED light, junction box, cable gland — all ATEX/IECEx certified, all shipped with full material traceability from a single engineering center."}
                </p>
              </div>
              <Link
                href="/products"
                className="hidden items-center gap-1 font-mono text-xs text-amber-500 transition-colors hover:text-amber-400 sm:flex"
              >
                {copy.ui.viewAllProducts}
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {localizedData.products
              .filter((p) => p.featured)
              .slice(0, 4)
              .map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 0.1}>
                  <Link href={`/products/${product.slug}`}>
                    <GlareHover>
                      <SpotlightCard className="group h-full p-6">
                        <div className="mb-4 flex items-center justify-between">
                          <Badge variant="spec">{product.categoryName}</Badge>
                          <span className="font-mono text-xs font-bold text-amber-500">
                            ${product.price.toLocaleString()}
                          </span>
                        </div>
                        <div className="mb-4 flex h-36 items-center justify-center rounded-lg border border-white/[0.04] bg-zinc-900/50">
                          <div className="text-center">
                            <Shield className="mx-auto h-10 w-10 text-zinc-700" />
                            <p className="mt-1 font-mono text-[9px] text-zinc-600 line-clamp-1">
                              {product.materialGrade}
                            </p>
                          </div>
                        </div>
                        <h3 className="font-mono text-xs font-bold tracking-wider text-zinc-100 line-clamp-1 transition-colors group-hover:text-amber-500">
                          {product.name}
                        </h3>
                        <p className="mt-2 font-mono text-[10px] leading-relaxed text-zinc-500 line-clamp-2">
                          {product.shortDescription}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          <span className="spec-badge text-[8px]">{product.exProofRating}</span>
                          <span className="spec-badge text-[8px]">{product.ipRating}</span>
                        </div>
                      </SpotlightCard>
                    </GlareHover>
                  </Link>
                </ScrollReveal>
              ))}
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ==================== CUSTOMER SEGMENTS ==================== */}
      <section className="relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                {locale === "ar" ? "القطاعات التي نخدمها" : locale === "es" ? "A QUIÉN SERVIMOS" : locale === "ru" ? "НАШИ КЛИЕНТЫ" : "WHO WE SERVE"}
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                {locale === "ar" ? "موثوق به في النفط والغاز وLNG والكيماويات" : locale === "es" ? "Confianza en petróleo · LNG · química" : locale === "ru" ? "Доверие в нефтегазовой, LNG и химической отрасли" : "Trusted by Oil Field · LNG · Chemical"}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {localizedSegments.map((segment, i) => (
              <ScrollReveal key={segment.name} delay={i * 0.1}>
                <SpotlightCard className="h-full p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/10 bg-amber-500/[0.03]">
                      <segment.icon className="h-5 w-5 text-amber-500/70" />
                    </div>
                    <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100">
                      {segment.name}
                    </h3>
                  </div>
                  <p className="font-mono text-[10px] leading-relaxed text-zinc-500">
                    {segment.description}
                  </p>
                  <div className="mt-4 space-y-1.5">
                    {segment.painPoints.map((pain) => (
                      <div key={pain} className="flex items-start gap-2">
                        <span className="mt-0.5 block h-1 w-1 rounded-full bg-red-500/60" />
                        <span className="font-mono text-[10px] text-zinc-500">{pain}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {segment.keyProducts.map((kp) => (
                      <span key={kp} className="rounded border border-amber-500/15 bg-amber-500/[0.03] px-2 py-0.5 font-mono text-[9px] text-amber-500">
                        {kp}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ==================== GLOBAL MARKETS ==================== */}
      <section className="relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                {locale === "ar" ? "حضور في الأسواق العالمية" : locale === "es" ? "PRESENCIA EN MERCADOS GLOBALES" : locale === "ru" ? "ПРИСУТСТВИЕ НА МИРОВЫХ РЫНКАХ" : "GLOBAL MARKET PRESENCE"}
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                {locale === "ar" ? "الشرق الأوسط · الولايات المتحدة · أفريقيا" : locale === "es" ? "Oriente Medio · EE. UU. · África" : locale === "ru" ? "Ближний Восток · США · Африка" : "Middle East · USA · Africa"}
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-500">
                {locale === "ar" ? "مخزون إقليمي وشركاء لوجستيون محليون وامتثال للشهادات لتسليم مشاريع EPC بسرعة في أسواقنا الرئيسية الثلاثة." : locale === "es" ? "Stock regional, cumplimiento local de certificaciones y socios logísticos para entregar rápidamente proyectos EPC en nuestros tres mercados principales." : locale === "ru" ? "Региональные склады, местное соответствие сертификатам и логистические партнёры для быстрой поставки EPC-проектов на трёх ключевых рынках." : "Regional warehouse stock, local certification compliance, and in-market logistics partners for rapid EPC project delivery across our three core markets."}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {marketData.map((market, i) => (
              <ScrollReveal key={market.region} delay={i * 0.1}>
                <div className={cn(
                  "relative overflow-hidden rounded-xl border border-white/[0.06] bg-metal-card p-6",
                )}>
                  <div className={cn("absolute top-0 left-0 right-0 h-1 bg-gradient-to-r", market.color)} />
                  <div className="mt-2 mb-4 flex items-center gap-3">
                    <market.icon className="h-5 w-5 text-amber-500/60" />
                    <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100">
                      {market.region}
                    </h3>
                  </div>
                  <p className="font-mono text-[10px] text-zinc-500">{market.countries}</p>
                  <div className="mt-4 space-y-2">
                    {market.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2 rounded border border-white/[0.04] bg-white/[0.01] px-3 py-2">
                        <ShoppingCart className="h-3 w-3 text-emerald-400/60" />
                        <span className="font-mono text-[10px] text-zinc-400">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ==================== SOLUTIONS ==================== */}
      <section className="relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12">
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                {locale === "ar" ? "معتمد للبيئات الحرجة" : locale === "es" ? "CERTIFICADO PARA ENTORNOS CRÍTICOS" : locale === "ru" ? "СЕРТИФИЦИРОВАНО ДЛЯ КРИТИЧЕСКИХ СРЕД" : "CERTIFIED FOR CRITICAL ENVIRONMENTS"}
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                {copy.ui.industrySolutions}
              </h2>
              <p className="mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-500">
                {locale === "ar" ? "حلول مسبقة الهندسة مع حزم اعتماد كاملة وتتبع للمواد وتقارير اختبار الضغط، جاهزة لتقديم مشاريع EPC." : locale === "es" ? "Soluciones prediseñadas con paquetes completos, trazabilidad de materiales e informes de presión, listas para proyectos EPC." : locale === "ru" ? "Предварительно спроектированные решения с полными сертификатами, прослеживаемостью материалов и отчётами о давлении для EPC-проектов." : "Pre-engineered solutions with complete certification packages, material traceability, and pressure test reports — ready for EPC project submission."}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {localizedData.solutions.map((solution, i) => {
              const Icon = iconMap[solution.icon] || Shield;
              return (
                <ScrollReveal key={solution.id} delay={i * 0.1}>
                  <Link href={`/solutions/${solution.slug}`}>
                    <SpotlightCard className="group h-full p-6">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-amber-500/10 bg-amber-500/[0.03]">
                        <Icon className="h-6 w-6 text-amber-500/80 transition-transform duration-300 group-hover:scale-110" />
                      </div>
                      <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100 transition-colors group-hover:text-amber-500">
                        {solution.name}
                      </h3>
                      <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-500 line-clamp-3">
                        {solution.headline}
                      </p>
                      <div className="mt-4 flex items-center gap-1 font-mono text-[10px] text-amber-500 opacity-0 transition-opacity group-hover:opacity-100">
                        {locale === "ar" ? "استكشف الحل" : locale === "es" ? "EXPLORAR SOLUCIÓN" : locale === "ru" ? "ИЗУЧИТЬ РЕШЕНИЕ" : "EXPLORE SOLUTION"}
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </SpotlightCard>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ==================== CERTIFICATIONS ==================== */}
      <section className="relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-amber-500/10 bg-metal-card p-8 sm:p-12">
              <div className="mx-auto max-w-3xl text-center">
                <Shield className="mx-auto h-12 w-12 text-amber-500" />
                <h2 className="mt-4 font-sans text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                  {locale === "ar" ? "هندسة تضع الاعتماد أولاً" : locale === "es" ? "Ingeniería centrada en la certificación" : locale === "ru" ? "Инженерия с приоритетом сертификации" : "Certification-First Engineering"}
                </h2>
                <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-400">
                  {locale === "ar" ? "يُشحن كل منتج مع وثائق اعتماد كاملة: شهادة فحص نوع EU وفق ATEX، وشهادة المطابقة IECEx، وتقرير إدراج UL، وشهادات اختبار المواد EN 10204 3.1، وتقارير اختبار الضغط الهيدروستاتيكي، وفحص FAIR البُعدي وفق AS9102." : locale === "es" ? "Cada producto se envía con documentación completa: certificado de examen UE según ATEX, certificado de conformidad IECEx, informe de listado UL, certificados de ensayo de material EN 10204 3.1, informes de presión hidrostática y FAIR dimensional según AS9102." : locale === "ru" ? "Каждое изделие поставляется с полным комплектом документов: сертификатом испытания типа EU по ATEX, сертификатом соответствия IECEx, отчётом UL, сертификатами материала EN 10204 3.1, отчётами гидростатических испытаний и размерным FAIR по AS9102." : "Every product ships with complete certification documentation: ATEX EU-Type Examination Certificate, IECEx Certificate of Conformity, UL Listing report, material mill test certificates (EN 10204 3.1), hydrostatic pressure test reports, and dimensional FAIR per AS9102 standards."}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">ATEX 2014/34/EU</span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">IECEx</span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">UL 1203</span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">ISO 9001:2015</span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">IP68 / IP69K</span>
                </div>
                <div className="mt-6">
                  <Link href="/certifications">
                    <Button variant="outline" size="sm" className="gap-2">
                      {copy.ui.certifications}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== CAD CTA ==================== */}
      <section className="relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-zinc-900 to-zinc-950 p-8 sm:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-2">
                <div>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                    {locale === "ar" ? "طلب عرض حزمة من مورد واحد" : locale === "es" ? "SOLICITUD DE PAQUETE DE UN PROVEEDOR" : locale === "ru" ? "ЗАПРОС КОМПЛЕКТА ОТ ОДНОГО ПОСТАВЩИКА" : "ONE-VENDOR PACKAGE RFQ"}
                  </span>
                  <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                    {locale === "ar" ? "هل تحتاج إلى حزمة كهربائية كاملة؟" : locale === "es" ? "¿Necesita un paquete eléctrico completo?" : locale === "ru" ? "Нужен полный электрический комплект?" : "Need a Complete Electrical Package?"}
                  </h2>
                   <p className="mt-4 font-mono text-xs leading-relaxed text-zinc-400">
                     {locale === "ar" ? "أرسلوا مواصفات الموقع وسنقدم عرضاً للحزمة الكاملة: غلاف كاميرا ومصابيح LED وصناديق توصيل ومداخل كبل، جميعها معتمدة وفق ATEX/IECEx من مصنع واحد. اسحبوا ملفات CAD أو أوراق المواصفات هنا. أرسلوا تفاصيل المشروع لمراجعة عرض موحد ووثائق الاعتماد." : locale === "es" ? "Envíenos las especificaciones del sitio y cotizaremos el paquete completo: carcasa de cámara, luces LED, cajas de conexiones y prensaestopas, todo certificado ATEX/IECEx por un solo fabricante. Arrastre aquí sus archivos CAD o fichas técnicas. Envíe los detalles para revisar una cotización consolidada y la documentación de certificación." : locale === "ru" ? "Передайте спецификации объекта, и мы рассчитаем полный комплект: корпус камеры, LED-светильники, соединительные коробки и кабельные вводы — всё сертифицировано ATEX/IECEx одним производителем. Перетащите сюда CAD-файлы или спецификации. Передайте данные проекта для проверки сводного расчёта и документов сертификации." : "Send us your site specifications and we'll quote the full package: camera housing, LED lights, junction boxes, and cable glands — all ATEX/IECEx certified from a single manufacturer. Drag your CAD files or spec sheets here. Submit your project details for a consolidated quotation and certification documentation review."}
                   </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                        <span className="spec-badge text-[9px]">{copy.ui.cameraHousing}</span>
                        <span className="spec-badge text-[9px]">{copy.ui.exLight}</span>
                        <span className="spec-badge text-[9px]">{copy.ui.junctionBox}</span>
                        <span className="spec-badge text-[9px]">{copy.ui.cableGland}</span>
                  </div>
                  <div className="mt-6">
                    <Button
                      size="lg"
                      className="gap-2"
                      onClick={() => setCadDrawerOpen(true)}
                    >
                      <HardDrive className="h-4 w-4" />
                       {copy.ui.submitCad}
                    </Button>
                  </div>
                </div>
                <div className="hidden lg:flex lg:items-center lg:justify-center">
                  <div className="relative">
                    <div className="flex h-64 w-64 items-center justify-center rounded-2xl border-2 border-dashed border-amber-500/20 bg-amber-500/[0.02]">
                      <div className="text-center">
                        <HardDrive className="mx-auto h-16 w-16 text-amber-500/30" />
                        <p className="mt-3 font-mono text-xs text-zinc-500">{locale === "ar" ? "اسحب ملفات CAD / أوراق المواصفات" : locale === "es" ? "ARRASTRE CAD / FICHAS TÉCNICAS" : locale === "ru" ? "ПЕРЕТАЩИТЕ CAD / СПЕЦИФИКАЦИИ" : "DRAG CAD / SPEC SHEETS"}</p>
                      </div>
                    </div>
                    <div className="absolute -right-4 -top-4 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <div className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="font-mono text-[9px] text-emerald-400">{locale === "ar" ? "TLS 1.3 مشفر" : locale === "es" ? "TLS 1.3 CIFRADO" : locale === "ru" ? "TLS 1.3 ЗАШИФРОВАНО" : "TLS 1.3 ENCRYPTED"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== WHITE-LABEL ==================== */}
      <section className="relative pb-24">
        <div className="container">
          <ScrollReveal>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.01] p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Building2 className="h-5 w-5 text-zinc-500" />
                <Globe className="h-5 w-5 text-zinc-500" />
              </div>
              <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-300">
                 {locale === "ar" ? "معدات بعلامة بيضاء — جاهزة لمشاريع EPC" : locale === "es" ? "HARDWARE DE MARCA BLANCA — LISTO PARA EPC" : locale === "ru" ? "ОБОРУДОВАНИЕ WHITE-LABEL — ГОТОВО ДЛЯ EPC" : "WHITE-LABEL HARDWARE — EPC READY"}
              </h3>
              <p className="mx-auto mt-2 max-w-2xl font-mono text-[11px] leading-relaxed text-zinc-500">
                 {locale === "ar" ? "معدات دون علامة خارجية لمتكاملي الأنظمة ومقاولي EPC. حزم اعتماد كاملة، ووثائق متوافقة مع ADNOC/Aramco، واعتماد NDAA Section 889، وتوفر مخزون في مستودعات دبي ولاغوس وهيوستن." : locale === "es" ? "Hardware sin marca para integradores de sistemas y contratistas EPC. Paquetes completos de certificación, documentación conforme con ADNOC/Aramco, certificación NDAA Section 889 y stock en almacenes de Dubái, Lagos y Houston." : locale === "ru" ? "Оборудование без внешней маркировки для системных интеграторов и EPC-подрядчиков. Полные пакеты сертификации, документы по ADNOC/Aramco, соответствие NDAA Section 889 и наличие на складах Дубая, Лагоса и Хьюстона." : "Fully de-branded hardware for system integrators and EPC contractors. Complete certification packages, ADNOC/Aramco compliant documentation, NDAA Section 889 certified, and Dubai/Lagos/Houston warehouse stock availability."}
                 <span className="text-amber-500"> {locale === "ar" ? "تتوفر اتفاقية NDA متبادلة قبل العرض." : locale === "es" ? "NDA متبادل متاح قبل عرض السعر." : locale === "ru" ? "Взаимное NDA доступно до расчёта." : "Mutual NDA available before quotation."}</span>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== FAQ + SEO INTERNAL LINKS ==================== */}
      <section className="relative py-24 border-t border-white/[0.06]">
        <div className="container">
          <FAQPageSchema faqs={localizedFaqs} />
          <BreadcrumbListSchema
            items={[
              { name: copy.ui.homeBreadcrumb, url: siteConfig.url },
              {
                name: "Explosion-Proof Hazardous Area Equipment",
                url: siteConfig.url,
              },
            ]}
          />

          <div className="grid gap-12 lg:grid-cols-2">
            {/* FAQ Section */}
            <div>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-zinc-100 mb-8">
                 {copy.faqTitle.homepage}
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

            {/* SEO Internal Links */}
            <div className="space-y-8">
              <SEOInternalLinks
                 title={copy.ui.browseCategories}
                links={[
                  { href: "/products/exptz-316l-pro", text: "EXPTZ-316L Pro — 316L Stainless Steel Explosion-Proof Camera Housing" },
                  { href: "/products/exptz-pan-tilt-hd", text: "EXPTZ Pan-Tilt HD — Heavy-Duty ATEX Pan-Tilt with Thermal Payload" },
                  { href: "/products/explight-led-100w", text: "EXLight LED-100W — ATEX 100W Explosion-Proof LED Floodlight" },
                  { href: "/products/exjb-316l-6way", text: "EXJB-316L 6-Way — Ex e Hazardous Area Junction Box" },
                  { href: "/products/excg-ss316l-m25", text: "EXCG-316L M25 — Dual-Certified Ex d/Ex e Cable Gland" },
                  { href: "/products/marinepro-ss304", text: "MarinePro SS304 — C5-M Marine-Grade PTZ Camera Enclosure" },
                ]}
              />
              <SEOInternalLinks
                 title={copy.ui.industrySolutions}
                links={[
                  { href: "/solutions/oil-gas", text: "Oil & Gas Refinery — Zone 1 Hazardous Area Surveillance Systems" },
                  { href: "/solutions/marine-offshore", text: "Marine & Offshore Platform — Salt-Spray Proof Camera Enclosures" },
                  { href: "/solutions/border-security", text: "Border & Critical Infrastructure — NDAA-Compliant Surveillance" },
                  { href: "/solutions/chemical", text: "Chemical Processing — IP69K Washdown-Proof Camera Housings" },
                ]}
              />
              <SEOInternalLinks
                 title={copy.ui.compliance}
                links={[
                  { href: "/certifications", text: "ATEX 2014/34/EU Certification — EU Explosion-Proof Equipment Directive" },
                  { href: "/certifications", text: "IECEx International Certification System — 35+ Country Acceptance" },
                  { href: "/certifications", text: "UL 1203 Listed — North American Explosion-Proof Standard (NEC/CEC)" },
                  { href: "/certifications", text: "IP68/IP69K Ingress Protection — Submersion & High-Pressure Washdown Rated" },
                ]}
              />
              <SEOInternalLinks
                 title={locale === "ar" ? "الأسواق والعملاء" : locale === "es" ? "MERCADOS Y CLIENTES" : locale === "ru" ? "РЫНКИ И КЛИЕНТЫ" : "MARKETS & CUSTOMERS"}
                links={[
                  { href: "/solutions/oil-gas", text: "Middle East Oil Field Explosion-Proof Equipment — Aramco/ADNOC Compliant" },
                  { href: "/products?cat=cable-gland", text: "LNG Plant Hazardous Area Cable Glands — Cryogenic Rated" },
                  { href: "/products/exptz-316l-pro", text: "Chemical Plant ATEX Camera Housing — HCl & Cl₂ Resistant 316L" },
                  { href: "/products?cat=explosion-proof", text: "Africa Zone 1 Surveillance Equipment — SONCAP Certified, Lagos Stock" },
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
