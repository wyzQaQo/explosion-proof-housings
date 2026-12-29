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
  ChevronDown,
  Building2,
  Globe,
  ScanEye,
  Wrench,
  Zap,
  MapPin,
  Factory,
  Waves,
  CheckCircle2,
} from "lucide-react";
import { IndustrialParticles } from "@/components/animations/industrial-particles";
import { ScrollReveal, CountUp } from "@/components/animations/scroll-animations";
import { SpotlightCard, GlareHover } from "@/components/animations/spotlight-card";
import { CADUploadDrawer } from "@/components/cad-upload-drawer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import products from "@/data/products.json";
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

const baseCategories = [
  {
    slug: "dual-spectrum-thermal",
    icon: ScanEye,
    itemCount: products.filter((p) => p.category === "dual-spectrum-thermal").length,
  },
  {
    slug: "explosion-proof",
    icon: Shield,
    itemCount: products.filter((p) => p.category === "explosion-proof").length,
  },
  {
    slug: "marine-grade",
    icon: Anchor,
    itemCount: products.filter((p) => p.category === "marine-grade").length,
  },
  {
    slug: "accessories",
    icon: Wrench,
    itemCount: products.filter((p) => p.category === "accessories").length,
  },
];

const HOME_COPY: Record<
  string,
  {
    badge: string;
    h1Top: string;
    h1Bottom: string;
    heroDesc: string;
    catEyebrow: string;
    catTitle: string;
    catDesc: string;
    categories: [string, string][];
    featEyebrow: string;
    featTitle: string;
    featDesc: string;
    segEyebrow: string;
    segTitle: string;
    segments: { name: string; description: string; painPoints: string[]; keyProducts: string[] }[];
    mktEyebrow: string;
    mktTitle: string;
    mktDesc: string;
    markets: { region: string; countries: string; highlights: string[]; color: string }[];
    solEyebrow: string;
    solDesc: string;
    exploreSol: string;
    certTitle: string;
    certDesc: string;
    cadEyebrow: string;
    cadTitle: string;
    cadDesc: string;
    cadDrop: string;
    cadTls: string;
    wlTitle: string;
    wlDesc: string;
    wlNda: string;
    mktLinksTitle: string;
  }
> = {
  en: {
    badge: "ATEX · IECEx · Ex d IIC T6 — HYDROGEN ELECTROLYZER · OFFSHORE · OIL & GAS",
    h1Top: "Explosion-Proof & Thermal",
    h1Bottom: "Ex d IIC T6 Camera Housings",
    heroDesc: "316L stainless steel flameproof and dual-spectrum germanium LWIR thermal camera housings engineered for Zone 1/2 green hydrogen electrolyzers, offshore platforms, LNG terminals, and chemical plants.",
    catEyebrow: "ENGINEERED ENCLOSURE ARCHITECTURE",
    catTitle: "Four Hazardous-Area Camera Housing Lines",
    catDesc: "From Ex d IIC T6 dual-spectrum thermal PTZ housings for invisible hydrogen flame monitoring to C5-M marine and Grade 2 titanium enclosures — all with full EN 10204 3.1 traceability.",
    categories: [
      ["Dual-Spectrum Thermal Ex d", "Ex d IIC T6 316L enclosures with DLC-coated Germanium LWIR + borosilicate windows for hydrogen electrolyzers & offshore."],
      ["Explosion-Proof Housings", "ATEX/IECEx-certified 316L & 304 PTZ, pan-tilt, dome, and fixed enclosures for Zone 1/2 hazardous surveillance."],
      ["Marine-Grade Enclosures", "C5-M salt-spray rated 304 stainless steel and Grade 2 titanium enclosures for ports, FPSOs, and splash zones."],
      ["Mounting Brackets & Kits", "316L stainless steel wall, pole, and custom CNC camera payload brackets engineered for harsh vibration loads."],
    ],
    featEyebrow: "FEATURED MODELS · BLUE-OCEAN SERIES",
    featTitle: "Dual-Spectrum Thermal & Zone 1 Flagships",
    featDesc: "Engineered for Gas Group IIC (hydrogen & acetylene) with DLC germanium LWIR optics, heated borosilicate windows, and IP68/IP69K sealing.",
    segEyebrow: "CRITICAL SECTORS SERVED",
    segTitle: "Hydrogen Electrolyzers · Offshore · Oil & Chemical",
    segments: [
      {
        name: "Green Hydrogen & Power-to-X",
        description: "PEM and alkaline electrolyzer halls, hydrogen compressor skids, and tube-trailer bays require Gas Group IIC containment and LWIR thermal imaging to detect invisible H₂ flames.",
        painPoints: ["Gas Group IIC (MESG < 0.5 mm) flamepath mandatory", "Invisible daylight hydrogen jet flames", "Early cell-stack & rectifier busbar hotspots", "Strict T6 (≤85°C) surface temperature limit"],
        keyProducts: ["EXH2-DualThermal-PTZ", "EXH2-ThermalFixed-316L", "EXPTZ-316L Pro"],
      },
      {
        name: "Offshore & FPSO Energy Decks",
        description: "Offshore wind-to-hydrogen converter platforms, LNG jetties, and FPSO decks combine hazardous gas zones with severe chloride salt fog and 240 km/h storm wind loads.",
        painPoints: ["C5-M chloride pitting & stress corrosion", "Salt buildup on unprotected optical glass", "240 km/h storm wind vibration stability", "Long unmanned offshore maintenance intervals"],
        keyProducts: ["EXOffshore-DualThermal-C5M", "MarineCorr Ti Grade 2", "MarinePro SS304"],
      },
      {
        name: "Refineries & Chemical Plants",
        description: "Downstream petrochemical crackers, LNG trains, and chlor-alkali process units expose surveillance hardware to H₂S, HCl, Cl₂ vapors, and high-pressure IP69K washdowns.",
        painPoints: ["H₂S, HCl & Cl₂ corrosive vapor attack", "CIP/SIP 80°C high-pressure chemical washdown", "Explosive gas & dust Zone 1 / Zone 21 rules", "FFKM elastomer & 100% XRF PMI traceability"],
        keyProducts: ["EXPTZ-316L Pro", "EXPTZ Pan-Tilt HD", "EXFixed-316L-GW"],
      },
    ],
    mktEyebrow: "GLOBAL COMPLIANCE COVERAGE",
    mktTitle: "Europe (ATEX) · Middle East · Americas",
    mktDesc: "Standardized ATEX 2014/34/EU, IECEx, and UL 1203 technical documentation packs prepared for international EPC tenders.",
    markets: [
      { region: "Europe & DACH (ATEX)", countries: "Germany · Netherlands · Norway · UK · Spain", highlights: ["ATEX 2014/34/EU Ex d IIC T6", "Green hydrogen electrolyzer ready", "EN 10204 3.1 mill certificates", "German & English engineering desk"], color: "from-amber-500/20 to-amber-500/0" },
      { region: "Middle East & GCC", countries: "UAE · Saudi Arabia · Qatar · Oman · Kuwait", highlights: ["IECEx & Ex d IIC T6 compliance", "+65°C desert thermal sunshields", "H₂S sour-gas 316L passivation", "Arabic & English RFQ documentation"], color: "from-emerald-500/20 to-emerald-500/0" },
      { region: "Americas & Offshore", countries: "USA · Canada · Brazil · Mexico · Gulf Coast", highlights: ["UL 1203 NEC/CEC markings available", "NDAA Section 889 structural hardware", "C5-M & 240 km/h hurricane ratings", "Direct WhatsApp +1 (786) 408-2951"], color: "from-blue-500/20 to-blue-500/0" },
    ],
    solEyebrow: "ENGINEERED FOR CRITICAL ENVIRONMENTS",
    solDesc: "Pre-engineered camera housing packages with material traceability, hydrostatic test records, and application-matched optical windows.",
    exploreSol: "EXPLORE SOLUTION",
    certTitle: "Certification-First Engineering",
    certDesc: "Every housing ships with traceable documentation: XRF PMI alloy verification (>2.5% Mo on 316L), EN 10204 3.1 material test certificates, individual 1.5× hydrostatic pressure test reports, CMM dimensional inspection, and model-specific ATEX / IECEx / UL certificate packs.",
    cadEyebrow: "CUSTOM CAMERA PAYLOAD INTEGRATION",
    cadTitle: "Need a Custom Thermal or PTZ Payload Fit?",
    cadDesc: "Send your camera 3D STEP model, thermal lens diameter, and hazardous zone classification. Our engineers design custom CNC brackets and specify dual-spectrum germanium/borosilicate windows within 48 hours.",
    cadDrop: "UPLOAD 3D CAD / SPEC SHEETS",
    cadTls: "TLS 1.3 ENCRYPTED",
    wlTitle: "WHITE-LABEL HARDWARE — EPC & OEM READY",
    wlDesc: "Neutral, unbranded stainless steel housings supplied directly to electrolyzer OEMs, security integrators, and EPC contractors worldwide with complete PMI, hydrostatic, and NDAA Section 889 declarations.",
    wlNda: "Mutual NDA available prior to technical review.",
    mktLinksTitle: "TECHNICAL GUIDES & APPLICATIONS",
  },
  de: {
    badge: "ATEX · IECEx · Ex d IIC T6 — WASSERSTOFF-ELEKTROLYSE · OFFSHORE · ÖL & GAS",
    h1Top: "Explosionsgeschützte &",
    h1Bottom: "Dual-Spektrum Ex-d-Gehäuse",
    heroDesc: "Druckfest gekapselte 316L-Edelstahl- und Dual-Spektrum-Wärmebild-Kameragehäuse (Ex d IIC T6) mit DLC-Germaniumoptik für grüne Wasserstoff-Elektrolyseure, Offshore-Plattformen, Raffinerien und Chemieparks.",
    catEyebrow: "MODULARE EX-GEHÄUSEARCHITEKTUR",
    catTitle: "Vier Produktlinien für Ex- und Offshore-Bereiche",
    catDesc: "Von Ex-d-IIC-T6 Dual-Spektrum-Wärmebild-PTZ-Gehäusen zur Erkennung unsichtbarer Wasserstoffflammen bis zu C5-M-Marine- und Titan-Grade-2-Gehäusen — durchgehend mit EN 10204 3.1.",
    categories: [
      ["Dual-Spektrum Wärmebild", "Ex-d-IIC-T6 316L-Gehäuse mit DLC-Germanium-LWIR- und Borosilikatfenster für H₂-Elektrolyseure & Offshore."],
      ["Ex-Kameragehäuse", "ATEX-/IECEx-zertifizierte 316L- & 304-PTZ-, Schwenk-Neige-, Kuppel- und Festgehäuse für Zone 1/2."],
      ["Marine-Gehäuse (C5-M)", "Salznebelbeständige 304-Edelstahl- und Titan-Grade-2-Gehäuse für Häfen, FPSOs und Spritzwasserzonen."],
      ["Montagehalterungen", "Schwingungsfeste 316L-Wand-, Mast- und kundenspezifische CNC-Kamerahalterungen für Industrieanlagen."],
    ],
    featEyebrow: "TOP-MODELLE · NEUE WASSERSTOFF- & OFFSHORE-SERIE",
    featTitle: "Dual-Spektrum-Wärmebild & Zone-1-Flaggschiffe",
    featDesc: "Ausgelegt für Gasgruppe IIC (Wasserstoff & Acetylen) mit DLC-Germanium-LWIR-Optik, beheiztem Borosilikatglas und IP68/IP69K-Abdichtung.",
    segEyebrow: "BRANCHEN & ANWENDUNGEN",
    segTitle: "Wasserstoff-Elektrolyse · Offshore · Chemie & Öl",
    segments: [
      {
        name: "Grüner Wasserstoff & Power-to-X",
        description: "PEM- und Alkali-Elektrolyseurhallen, H₂-Verdichter und Trailer-Verladungen verlangen Gasgruppe IIC sowie LWIR-Wärmebild zur Erkennung unsichtbarer Wasserstoffflammen.",
        painPoints: ["Gasgruppe IIC (MESG < 0,5 mm) zwingend erforderlich", "Bei Tageslicht unsichtbare Wasserstoffflammen", "Früherkennung von Stack- & Stromschienen-Hotspots", "Strenge T6-Oberflächengrenze (≤85 °C)"],
        keyProducts: ["EXH2-DualThermal-PTZ", "EXH2-ThermalFixed-316L", "EXPTZ-316L Pro"],
      },
      {
        name: "Offshore- & FPSO-Energiedecks",
        description: "Offshore-Wind-zu-Wasserstoff-Plattformen, LNG-Anleger und FPSO-Decks kombinieren Ex-Zonen mit massivem Salznebel und 240 km/h Orkanlasten.",
        painPoints: ["C5-M Chlorid-Lochfraß & Spannungsrisskorrosion", "Salzablagerungen auf ungeschützten Optiken", "Schwingungsstabilität bis 240 km/h Windlast", "Lange unbemannte Offshore-Wartungsintervalle"],
        keyProducts: ["EXOffshore-DualThermal-C5M", "MarineCorr Ti Grade 2", "MarinePro SS304"],
      },
      {
        name: "Raffinerien & Chemieparks",
        description: "Petrochemische Cracker, LNG-Anlagen und Chlor-Alkali-Prozesse beanspruchen Kameraschutz durch H₂S, HCl, Cl₂ und IP69K-Heißwasserreinigung.",
        painPoints: ["Korrosion durch H₂S-, HCl- und Cl₂-Dämpfe", "CIP-/SIP-Hochdruckreinigung bei 80 °C", "Gas- & Staub-Ex-Schutz Zone 1 / Zone 21", "FFKM-Dichtungen & 100 % XRF-PMI-Nachweis"],
        keyProducts: ["EXPTZ-316L Pro", "EXPTZ Pan-Tilt HD", "EXFixed-316L-GW"],
      },
    ],
    mktEyebrow: "INTERNATIONALE NORMENKOMPETENZ",
    mktTitle: "Europa (ATEX) · Naher Osten · Amerika",
    mktDesc: "Einheitliche Dokumentationspakete nach ATEX 2014/34/EU, IECEx und UL 1203 für internationale EPC-Ausschreibungen.",
    markets: [
      { region: "Europa & DACH (ATEX)", countries: "Deutschland · Niederlande · Norwegen · UK · Spanien", highlights: ["ATEX 2014/34/EU Ex d IIC T6", "Ausgelegt für H₂-Elektrolyseure", "Werkstoffzeugnisse EN 10204 3.1", "Deutsch- & englischsprachiger Support"], color: "from-amber-500/20 to-amber-500/0" },
      { region: "Naher Osten & GCC", countries: "VAE · Saudi-Arabien · Katar · Oman · Kuwait", highlights: ["IECEx & Ex d IIC T6 Konformität", "Sonnenschutzdächer bis +65 °C", "H₂S-beständiges 316L passiviert", "Dokumentation auf Englisch & Arabisch"], color: "from-emerald-500/20 to-emerald-500/0" },
      { region: "Nord- & Südamerika", countries: "USA · Kanada · Brasilien · Mexiko · Golfküste", highlights: ["UL 1203 NEC/CEC-Ausführungen", "NDAA-Section-889-konforme Mechanik", "C5-M & 240 km/h Hurrikan-Auslegung", "Direkt-WhatsApp +1 (786) 408-2951"], color: "from-blue-500/20 to-blue-500/0" },
    ],
    solEyebrow: "FÜR KRITISCHE PROZESSUMGEBUNGEN",
    solDesc: "Vorkonfigurierte Gehäusepakete mit Werkstoffrückverfolgbarkeit, hydrostatischen Prüfberichten und anwendungsspezifischen Sicht- und Wärmebildfenstern.",
    exploreSol: "LÖSUNG ENTDECKEN",
    certTitle: "Zertifizierungsorientiertes Engineering",
    certDesc: "Jedes Gehäuse wird mit nachvollziehbarer Prüfdokumentation geliefert: 100 % XRF-PMI-Legierungsprüfung (>2,5 % Mo bei 316L), Werkstoffzeugnis EN 10204 3.1, Einzel-Druckprüfung beim 1,5-Fachen des Auslegungsdrucks, KMG-Maßprotokoll und modellspezifische ATEX-/IECEx-/UL-Nachweise.",
    cadEyebrow: "KUNDENSPEZIFISCHE KAMERA-INTEGRATION",
    cadTitle: "Individuelle Wärmebild- oder PTZ-Anpassung?",
    cadDesc: "Übermitteln Sie Ihr 3D-STEP-Modell, den Objektivdurchmesser und die Ex-Zoneneinstufung. Unsere Ingenieure erstellen binnen 48 Stunden präzise CNC-Halterungen sowie passende Germanium-/Borosilikat-Fensterkonfigurationen.",
    cadDrop: "3D-CAD / SPEZIFIKATION HOCHLADEN",
    cadTls: "TLS 1.3 VERSCHLÜSSELT",
    wlTitle: "WHITE-LABEL-GEHÄUSE — BEREIT FÜR EPC & OEM",
    wlDesc: "Neutrale Edelstahlgehäuse ohne Fremdbranding für Elektrolyseur-OEMs, Systemintegratoren und EPC-Unternehmen weltweit — inklusive PMI-, Druckprüf- und NDAA-Section-889-Erklärung.",
    wlNda: "Gegenseitige NDA vor technischer Prüfung verfügbar.",
    mktLinksTitle: "FACHLEITFÄDEN & ANWENDUNGEN",
  },
  ar: {
    badge: "ATEX · IECEx · Ex d IIC T6 — محللات الهيدروجين · المنصات البحرية · النفط والغاز",
    h1Top: "أغلفة كاميرات مقاومة للانفجار",
    h1Bottom: "وحرارية مزدوجة الطيف Ex d IIC",
    heroDesc: "أغلفة فولاذ 316L مقاومة للانفجار وأغلفة تصوير حراري مزدوج الطيف بنوافذ جرمانيوم LWIR لصالات محللات الهيدروجين الأخضر في Zone 1/2 والمنصات البحرية ومصافي النفط والكيماويات.",
    catEyebrow: "بنية أغلفة مصممة للمناطق الخطرة",
    catTitle: "أربعة خطوط متخصصة لأغلفة الكاميرات الخطرة والبحرية",
    catDesc: "من أغلفة PTZ الحرارية مزدوجة الطيف Ex d IIC T6 لرصد لهب الهيدروجين غير المرئي إلى أغلفة C5-M والتيتانيوم Grade 2 مع تتبع كامل للمواد EN 10204 3.1.",
    categories: [
      ["حراري مزدوج الطيف Ex d", "أغلفة 316L بتصنيف Ex d IIC T6 مع نافذة جرمانيوم DLC للأشعة الحرارية وبوروسيليكات لمحللات الهيدروجين والبحر."],
      ["أغلفة مقاومة للانفجار", "أغلفة PTZ وثابتة وقبة من 316L و304 معتمدة وفق ATEX/IECEx لمراقبة المناطق الخطرة Zone 1/2."],
      ["أغلفة بحرية C5-M", "أغلفة فولاذ 304 وتيتانيوم Grade 2 مقاومة لرذاذ الملح للموانئ ومنصات FPSO ومناطق الرذاذ."],
      ["حوامل وأطقم التركيب", "حوامل جدارية وأعمدة وحوامل CNC مخصصة من فولاذ 316L مقاومة للاهتزازات القاسية."],
    ],
    featEyebrow: "أبرز الطرازات · سلسلة الهيدروجين والمنصات البحرية",
    featTitle: "أغلفة حرارية مزدوجة الطيف وطرازات Zone 1 الرائدة",
    featDesc: "مصممة لمجموعة الغاز IIC (الهيدروجين والأسيتيلين) ببصريات جرمانيوم DLC وزجاج بوروسيليكات مُسخّن وحماية IP68/IP69K.",
    segEyebrow: "القطاعات الحيوية المخدومة",
    segTitle: "محللات الهيدروجين · المنصات البحرية · النفط والكيماويات",
    segments: [
      {
        name: "الهيدروجين الأخضر وPower-to-X",
        description: "تتطلب صالات محللات PEM والقلوية وضواغط الهيدروجين احتواءً لمجموعة الغاز IIC وتصويراً حرارياً LWIR لاكتشاف لهب الهيدروجين غير المرئي.",
        painPoints: ["مسار لهب مجموعة الغاز IIC (MESG < 0.5 mm) إلزامي", "لهب الهيدروجين غير مرئي تقريباً نهاراً", "كشف مبكر لسخونة الخلايا وقضبان التوصيل", "حد حرارة سطح صارم T6 (≤85°C)"],
        keyProducts: ["EXH2-DualThermal-PTZ", "EXH2-ThermalFixed-316L", "EXPTZ-316L Pro"],
      },
      {
        name: "المنصات البحرية وأسطح FPSO",
        description: "تجمع منصات تحويل الرياح إلى هيدروجين وأرصفة LNG ومنصات FPSO بين مناطق الغاز الخطرة ورذاذ الملح ورياح 240 كم/س.",
        painPoints: ["تآكل الكلوريد النقري C5-M", "تراكم الأملاح على النوافذ البصرية غير المحمية", "ثبات ضد رياح العواصف حتى 240 كم/س", "فترات صيانة بحرية طويلة دون طاقم"],
        keyProducts: ["EXOffshore-DualThermal-C5M", "MarineCorr Ti Grade 2", "MarinePro SS304"],
      },
      {
        name: "المصافي والمصانع الكيميائية",
        description: "تعرض وحدات التكسير البتروكيميائي ومصانع LNG والكلور الكاميرات لأبخرة H₂S وHCl وCl₂ والغسل عالي الضغط IP69K.",
        painPoints: ["تآكل أبخرة H₂S وHCl وCl₂ العدوانية", "غسل كيميائي عالي الضغط CIP/SIP بدرجة 80°C", "متطلبات الغاز والغبار Zone 1 / Zone 21", "موانع FFKM وتحقق PMI بالأشعة السينية"],
        keyProducts: ["EXPTZ-316L Pro", "EXPTZ Pan-Tilt HD", "EXFixed-316L-GW"],
      },
    ],
    mktEyebrow: "امتثال للأسواق العالمية",
    mktTitle: "أوروبا (ATEX) · الشرق الأوسط · الأمريكتان",
    mktDesc: "حزم وثائق فنية متوافقة مع ATEX 2014/34/EU وIECEx وUL 1203 جاهزة لمناقصات EPC الدولية.",
    markets: [
      { region: "أوروبا ومنطقة DACH", countries: "ألمانيا · هولندا · النرويج · المملكة المتحدة · إسبانيا", highlights: ["امتثال ATEX 2014/34/EU Ex d IIC T6", "جاهز لمشاريع محللات الهيدروجين", "شهادات المواد EN 10204 3.1", "دعم هندسي بالألمانية والإنجليزية"], color: "from-amber-500/20 to-amber-500/0" },
      { region: "الشرق الأوسط والخليج", countries: "الإمارات · السعودية · قطر · عُمان · الكويت", highlights: ["اعتماد IECEx وEx d IIC T6", "حواجب شمس صحراوية حتى +65°C", "تخميل 316L المقاوم لغاز H₂S الحمضي", "دعم وعروض بالعربية والإنجليزية"], color: "from-emerald-500/20 to-emerald-500/0" },
      { region: "الأمريكتان والمنصات البحرية", countries: "الولايات المتحدة · كندا · البرازيل · المكسيك", highlights: ["وسوم UL 1203 NEC/CEC متاحة", "هيكل ميكانيكي متوافق مع NDAA 889", "تصنيف بحري C5-M ورياح 240 كم/س", "واتساب مباشر +1 (786) 408-2951"], color: "from-blue-500/20 to-blue-500/0" },
    ],
    solEyebrow: "مصممة للبيئات الحرجة",
    solDesc: "حزم أغلفة مسبقة الهندسة مع تتبع المواد وتقارير الاختبار الهيدروستاتيكي ونوافذ بصرية وحرارية ملائمة للتطبيق.",
    exploreSol: "استكشف الحل",
    certTitle: "هندسة تضع الاعتماد والجودة أولاً",
    certDesc: "يُشحن كل غلاف بوثائق قابلة للتتبع: اختبار PMI للسبائك بالأشعة السينية (>2.5% موليبدينوم في 316L)، وشهادات EN 10204 3.1، وتقرير اختبار ضغط هيدروستاتيكي 1.5× لكل وحدة، وفحص CMM، وحزم شهادات ATEX وIECEx وUL الخاصة بالطراز.",
    cadEyebrow: "دمج مخصص لحمولات الكاميرا",
    cadTitle: "هل تحتاجون ملاءمة مخصصة لكاميرا حرارية أو PTZ؟",
    cadDesc: "أرسلوا نموذج STEP ثلاثي الأبعاد وقطر العدسة الحرارية وتصنيف المنطقة الخطرة؛ سيصمم مهندسونا حوامل CNC مخصصة خلال 48 ساعة.",
    cadDrop: "ارفع ملفات CAD / المواصفات",
    cadTls: "تشفير TLS 1.3",
    wlTitle: "أجهزة بعلامة بيضاء — جاهزة لمشاريع EPC وOEM",
    wlDesc: "أغلفة فولاذ مقاوم للصدأ دون علامة خارجية لمصنّعي محللات الهيدروجين ومتكاملي الأنظمة ومقاولي EPC مع كامل وثائق PMI والضغط وNDAA Section 889.",
    wlNda: "تتوفر اتفاقية NDA متبادلة قبل المراجعة الفنية.",
    mktLinksTitle: "الأدلة الفنية والتطبيقات",
  },
  es: {
    badge: "ATEX · IECEx · Ex d IIC T6 — ELECTROLIZADORES H₂ · OFFSHORE · PETRÓLEO Y GAS",
    h1Top: "Carcasas Antideflagrantes y",
    h1Bottom: "Térmicas Ex d IIC T6",
    heroDesc: "Carcasas antideflagrantes en acero inoxidable 316L y soluciones térmicas de doble espectro con ventana de germanio LWIR para electrolizadores de hidrógeno verde, plataformas offshore, terminales LNG y plantas químicas.",
    catEyebrow: "ARQUITECTURA DE ENVOLVENTES CERTIFICADAS",
    catTitle: "Cuatro líneas de carcasas para áreas peligrosas y marinas",
    catDesc: "Desde carcasas PTZ térmicas de doble espectro Ex d IIC T6 para llamas invisibles de hidrógeno hasta envolventes marinas C5-M y de titanio Grado 2 con trazabilidad EN 10204 3.1.",
    categories: [
      ["Térmica doble espectro Ex d", "Carcasas 316L Ex d IIC T6 con ventana de germanio DLC (LWIR) y borosilicato para hidrógeno y offshore."],
      ["Carcasas antideflagrantes", "Carcasas PTZ, pan-tilt, domo y fijas en 316L y 304 certificadas ATEX/IECEx para Zone 1/2."],
      ["Carcasas marinas C5-M", "Envolventes en acero 304 y titanio Grado 2 resistentes a niebla salina para puertos, FPSO y salpicaduras."],
      ["Soportes y kits de montaje", "Soportes de pared, mástil y adaptadores CNC a medida en acero inoxidable 316L."],
    ],
    featEyebrow: "MODELOS DESTACADOS · SERIE HIDRÓGENO Y OFFSHORE",
    featTitle: "Térmica de doble espectro y referentes Zone 1",
    featDesc: "Diseñadas para grupo de gas IIC (hidrógeno y acetileno) con óptica de germanio DLC, borosilicato calefactado y sellado IP68/IP69K.",
    segEyebrow: "SECTORES CRÍTICOS ATENDIDOS",
    segTitle: "Electrolizadores H₂ · Offshore · Refinería y Química",
    segments: [
      {
        name: "Hidrógeno verde y Power-to-X",
        description: "Las salas de electrolizadores PEM y alcalinos y los compresores de H₂ requieren contención grupo IIC y termografía LWIR para detectar llamas invisibles.",
        painPoints: ["Paso de llama grupo IIC (MESG < 0,5 mm) obligatorio", "Llamas de hidrógeno casi invisibles a la luz del día", "Detección temprana de puntos calientes en pilas y barras", "Límite superficial estricto T6 (≤85 °C)"],
        keyProducts: ["EXH2-DualThermal-PTZ", "EXH2-ThermalFixed-316L", "EXPTZ-316L Pro"],
      },
      {
        name: "Offshore y cubiertas FPSO",
        description: "Las plataformas offshore de hidrógeno eólico, muelles LNG y FPSO combinan zonas clasificadas con niebla salina intensa y ráfagas de 240 km/h.",
        painPoints: ["Picaduras y corrosión bajo tensión C5-M", "Depósitos salinos sobre ópticas sin protección", "Estabilidad estructural ante vientos de 240 km/h", "Largos intervalos entre visitas de mantenimiento"],
        keyProducts: ["EXOffshore-DualThermal-C5M", "MarineCorr Ti Grade 2", "MarinePro SS304"],
      },
      {
        name: "Refinerías y plantas químicas",
        description: "Crackers petroquímicos, trenes LNG y procesos cloro-álcali exponen los equipos a vapores de H₂S, HCl, Cl₂ y lavados de alta presión IP69K.",
        painPoints: ["Corrosión por vapores de H₂S, HCl y Cl₂", "Lavado químico CIP/SIP a 80 °C y alta presión", "Atmósferas de gas y polvo Zone 1 / Zone 21", "Juntas FFKM y trazabilidad PMI XRF al 100 %"],
        keyProducts: ["EXPTZ-316L Pro", "EXPTZ Pan-Tilt HD", "EXFixed-316L-GW"],
      },
    ],
    mktEyebrow: "COBERTURA NORMATIVA GLOBAL",
    mktTitle: "Europa (ATEX) · Oriente Medio · América",
    mktDesc: "Paquetes documentales ATEX 2014/34/UE, IECEx y UL 1203 listos para licitaciones EPC internacionales.",
    markets: [
      { region: "Europa y DACH (ATEX)", countries: "Alemania · Países Bajos · Noruega · Reino Unido · España", highlights: ["ATEX 2014/34/UE Ex d IIC T6", "Listo para electrolizadores de H₂", "Certificados de colada EN 10204 3.1", "Soporte en español, alemán e inglés"], color: "from-amber-500/20 to-amber-500/0" },
      { region: "Oriente Medio y GCC", countries: "EAU · Arabia Saudí · Qatar · Omán · Kuwait", highlights: ["Conformidad IECEx y Ex d IIC T6", "Parasoles térmicos hasta +65 °C", "Acero 316L pasivado para gas ácido H₂S", "Documentación técnica multilingüe"], color: "from-emerald-500/20 to-emerald-500/0" },
      { region: "América y Offshore", countries: "EE. UU. · Canadá · Brasil · México · Golfo", highlights: ["Marcado UL 1203 NEC/CEC disponible", "Hardware estructural NDAA Section 889", "Clasificación C5-M y vientos 240 km/h", "WhatsApp directo +1 (786) 408-2951"], color: "from-blue-500/20 to-blue-500/0" },
    ],
    solEyebrow: "DISEÑADAS PARA ENTORNOS CRÍTICOS",
    solDesc: "Paquetes prediseñados con trazabilidad de materiales, informes hidrostáticos y ventanas ópticas adaptadas a cada aplicación.",
    exploreSol: "EXPLORAR SOLUCIÓN",
    certTitle: "Ingeniería centrada en la certificación",
    certDesc: "Cada carcasa incluye documentación trazable: verificación de aleación PMI XRF (>2,5 % Mo en 316L), certificados EN 10204 3.1, ensayo hidrostático individual a 1,5×, inspección dimensional CMM y expediente ATEX / IECEx / UL según modelo.",
    cadEyebrow: "INTEGRACIÓN DE CARGAS DE CÁMARA A MEDIDA",
    cadTitle: "¿Necesita adaptar una cámara térmica o PTZ?",
    cadDesc: "Envíe el modelo 3D STEP de su cámara, el diámetro de óptica térmica y la clasificación de zona. Diseñamos soportes CNC y ventanas de germanio/borosilicato en 48 horas.",
    cadDrop: "CARGAR CAD 3D / FICHAS TÉCNICAS",
    cadTls: "CIFRADO TLS 1.3",
    wlTitle: "HARDWARE WHITE-LABEL — LISTO PARA EPC Y OEM",
    wlDesc: "Carcasas de acero inoxidable sin marca externa para fabricantes OEM de electrolizadores, integradores y contratistas EPC con informes PMI, hidrostáticos y declaración NDAA Section 889.",
    wlNda: "Acuerdo NDA mutuo disponible antes de la revisión técnica.",
    mktLinksTitle: "GUÍAS TÉCNICAS Y APLICACIONES",
  },
  ru: {
    badge: "ATEX · IECEx · Ex d IIC T6 — ВОДОРОДНЫЕ ЭЛЕКТРОЛИЗЁРЫ · ШЕЛЬФ · НЕФТЕГАЗ",
    h1Top: "Взрывозащищённые и",
    h1Bottom: "тепловизионные корпуса Ex d IIC",
    heroDesc: "Взрывонепроницаемые корпуса из стали 316L и двухспектральные тепловизионные корпуса с германиевым LWIR-окном для цехов водородных электролизёров Zone 1/2, морских платформ, СПГ-терминалов и химзаводов.",
    catEyebrow: "ИНЖЕНЕРНАЯ ЛИНЕЙКА КОРПУСОВ",
    catTitle: "Четыре линейки корпусов для опасных и морских зон",
    catDesc: "От двухспектральных тепловизионных PTZ-корпусов Ex d IIC T6 для контроля невидимого пламени водорода до морских C5-M и титановых корпусов Grade 2 с прослеживаемостью EN 10204 3.1.",
    categories: [
      ["Двухспектральная тепловизия", "Корпуса 316L Ex d IIC T6 с германиевым окном DLC (LWIR) и боросиликатным окном для H₂ и шельфа."],
      ["Взрывозащищённые корпуса", "Сертифицированные ATEX/IECEx PTZ-, поворотные, купольные и фиксированные корпуса 316L/304 для Zone 1/2."],
      ["Морские корпуса C5-M", "Корпуса из стали 304 и титана Grade 2 для портов, FPSO и зон морских брызг."],
      ["Монтажные кронштейны", "Настенные, мачтовые и индивидуальные CNC-кронштейны из стали 316L для высоких вибраций."],
    ],
    featEyebrow: "КЛЮЧЕВЫЕ МОДЕЛИ · ВОДОРОД И ШЕЛЬФ",
    featTitle: "Двухспектральная тепловизия и флагманы Zone 1",
    featDesc: "Разработаны для газовой группы IIC (водород и ацетилен) с германиевой оптикой DLC, обогреваемым боросиликатом и защитой IP68/IP69K.",
    segEyebrow: "КЛЮЧЕВЫЕ ОТРАСЛИ",
    segTitle: "Водородные электролизёры · Шельф · НПЗ и химия",
    segments: [
      {
        name: "Зелёный водород и Power-to-X",
        description: "Цехи PEM- и щелочных электролизёров и компрессорные H₂ требуют взрывозащиты группы IIC и LWIR-тепловизии для обнаружения невидимого пламени водорода.",
        painPoints: ["Обязательный зазор группы IIC (MESG < 0,5 мм)", "Невидимое днём факельное пламя водорода", "Ранний контроль перегрева ячеек и шин", "Строгий предел поверхности T6 (≤85 °C)"],
        keyProducts: ["EXH2-DualThermal-PTZ", "EXH2-ThermalFixed-316L", "EXPTZ-316L Pro"],
      },
      {
        name: "Шельф и палубы FPSO",
        description: "Морские водородные платформы, СПГ-причалы и FPSO сочетают опасные газовые зоны с агрессивным соляным туманом и ветром 240 км/ч.",
        painPoints: ["Хлоридная питтинговая коррозия C5-M", "Соляной налёт на незащищённой оптике", "Устойчивость при штормовом ветре 240 км/ч", "Длительные межсервисные интервалы"],
        keyProducts: ["EXOffshore-DualThermal-C5M", "MarineCorr Ti Grade 2", "MarinePro SS304"],
      },
      {
        name: "НПЗ и химические заводы",
        description: "Нефтехимические установки, СПГ-линии и хлор-щелочные цеха воздействуют парами H₂S, HCl, Cl₂ и мойкой высокого давления IP69K.",
        painPoints: ["Коррозия от паров H₂S, HCl и Cl₂", "Мойка CIP/SIP при 80 °C под давлением", "Газовые и пылевые зоны Zone 1 / Zone 21", "Уплотнения FFKM и 100% PMI-контроль"],
        keyProducts: ["EXPTZ-316L Pro", "EXPTZ Pan-Tilt HD", "EXFixed-316L-GW"],
      },
    ],
    mktEyebrow: "МЕЖДУНАРОДНОЕ СООТВЕТСТВИЕ",
    mktTitle: "Европа (ATEX) · Ближний Восток · Америка",
    mktDesc: "Стандартизированные пакеты документации ATEX 2014/34/EU, IECEx и UL 1203 для международных EPC-тендеров.",
    markets: [
      { region: "Европа и DACH (ATEX)", countries: "Германия · Нидерланды · Норвегия · Великобритания · Испания", highlights: ["ATEX 2014/34/EU Ex d IIC T6", "Готовность к проектам H₂-электролиза", "Сертификаты металла EN 10204 3.1", "Инженерная поддержка на EN/DE/RU"], color: "from-amber-500/20 to-amber-500/0" },
      { region: "Ближний Восток и GCC", countries: "ОАЭ · Саудовская Аравия · Катар · Оман · Кувейт", highlights: ["Соответствие IECEx и Ex d IIC T6", "Солнцезащитные экраны до +65 °C", "Пассивированная 316L против H₂S", "Многоязычная документация RFQ"], color: "from-emerald-500/20 to-emerald-500/0" },
      { region: "Америка и шельф", countries: "США · Канада · Бразилия · Мексика", highlights: ["Исполнения с маркировкой UL 1203", "Механический корпус по NDAA 889", "Класс C5-M и ветровая нагрузка 240 км/ч", "Прямой WhatsApp +1 (786) 408-2951"], color: "from-blue-500/20 to-blue-500/0" },
    ],
    solEyebrow: "ДЛЯ КРИТИЧЕСКИХ ПРОИЗВОДСТВ",
    solDesc: "Готовые комплекты корпусов с прослеживаемостью материалов, гидростатическими протоколами и специализированной оптикой.",
    exploreSol: "ИЗУЧИТЬ РЕШЕНИЕ",
    certTitle: "Инженерия с приоритетом сертификации",
    certDesc: "Каждый корпус сопровождается проверяемой документацией: XRF-PMI контроль сплава (>2,5% Mo для 316L), сертификаты EN 10204 3.1, индивидуальный отчёт гидроиспытаний 1,5×, измерения CMM и пакет сертификатов ATEX / IECEx / UL.",
    cadEyebrow: "ИНДИВИДУАЛЬНАЯ ИНТЕГРАЦИЯ КАМЕР",
    cadTitle: "Нужна адаптация под тепловизор или PTZ-модуль?",
    cadDesc: "Отправьте 3D-модель STEP, диаметр тепловизионного объектива и класс зоны — наши инженеры подготовят проект CNC-кронштейна за 48 часов.",
    cadDrop: "ЗАГРУЗИТЬ 3D CAD / СПЕЦИФИКАЦИИ",
    cadTls: "ШИФРОВАНИЕ TLS 1.3",
    wlTitle: "WHITE-LABEL ОБОРУДОВАНИЕ — ДЛЯ EPC И OEM",
    wlDesc: "Корпуса из нержавеющей стали без внешней маркировки для производителей электролизёров, интеграторов и EPC-подрядчиков с отчётами PMI, гидроиспытаний и декларацией NDAA Section 889.",
    wlNda: "Взаимное NDA доступно до технической проверки.",
    mktLinksTitle: "ТЕХНИЧЕСКИЕ РУКОВОДСТВА И ПРИМЕНЕНИЯ",
  },
};

export default function HomePage() {
  const locale = useLocale();
  const copy = getCopy(locale);
  const hc = HOME_COPY[locale] ?? HOME_COPY.en;
  const localizedData = getLocalizedData(locale);
  const localizedFaqs = getFaqs(locale, "homepage", localizedData.faqs.homepage);
  const [cadDrawerOpen, setCadDrawerOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.96]);

  const localizedCategories = baseCategories.map((cat, idx) => ({
    ...cat,
    name: hc.categories[idx][0],
    description: hc.categories[idx][1],
  }));

  const stats = [
    { label: copy.ui.certifiedProductsStat, value: products.length, suffix: "" },
    { label: copy.ui.countriesStat, value: 85, suffix: "°C T6" },
    { label: copy.ui.engineersStat, value: 100, suffix: "%" },
    { label: copy.ui.rdStat, value: 14, suffix: "+" },
  ];

  const segmentIcons = [Zap, Waves, Factory];
  const marketIcons = [Globe, Shield, MapPin];

  return (
    <div className="relative">
      {/* ==================== HERO ==================== */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <IndustrialParticles />
        <div className="industrial-grid absolute inset-0 -z-10 opacity-30" />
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
                  <span className="flex h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-amber-500">
                    {hc.badge}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h1 className="text-center font-sans text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                <span className="text-zinc-100">{hc.h1Top}</span>{" "}
                <br />
                <span className="text-gradient-amber">{hc.h1Bottom}</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.35}>
              <p className="mx-auto mt-8 max-w-2xl text-center font-mono text-sm leading-relaxed text-zinc-400">
                {hc.heroDesc}
              </p>
            </ScrollReveal>

            {/* 4 Pillar Quick Links */}
            <ScrollReveal delay={0.45}>
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {localizedCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products?cat=${cat.slug}`}
                    className="group flex flex-col items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.01] p-4 text-center transition-all hover:border-amber-500/25 hover:bg-amber-500/[0.03]"
                  >
                    <cat.icon className="h-5 w-5 text-zinc-400 transition-colors group-hover:text-amber-500" aria-hidden="true" />
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-400 transition-colors group-hover:text-zinc-100">
                      {cat.name}
                    </span>
                  </Link>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.55}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/products">
                  <Button size="lg" className="gap-2">
                    <Shield className="h-4 w-4" aria-hidden="true" />
                    {copy.ui.viewAllProducts}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2"
                  onClick={() => setCadDrawerOpen(true)}
                >
                  <HardDrive className="h-4 w-4" aria-hidden="true" />
                  {copy.ui.submitCad}
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.7}>
              <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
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
      <section className="cv-auto relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                {hc.catEyebrow}
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                {hc.catTitle}
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-400">
                {hc.catDesc}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {localizedCategories.map((cat, i) => (
              <ScrollReveal key={cat.slug} delay={i * 0.08}>
                <Link href={`/products?cat=${cat.slug}`} className="cq-card block h-full">
                  <SpotlightCard className="group h-full p-6 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/15 bg-amber-500/[0.04]">
                      <cat.icon className="h-8 w-8 text-amber-500/80 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                    </div>
                    <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100 transition-colors group-hover:text-amber-500">
                      {cat.name}
                    </h3>
                    <p className="mt-2 font-mono text-[10px] leading-relaxed text-zinc-400">
                      {cat.description}
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-500">
                        {cat.itemCount} {copy.ui.models}
                      </span>
                      <ArrowRight className="h-3 w-3 text-amber-500/60 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </div>
                  </SpotlightCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ==================== FEATURED PRODUCTS (WITH REAL PHOTOS) ==================== */}
      <section className="cv-auto relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12 flex items-end justify-between">
              <div>
                <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                  {hc.featEyebrow}
                </span>
                <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                  {hc.featTitle}
                </h2>
                <p className="mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-400">
                  {hc.featDesc}
                </p>
              </div>
              <Link
                href="/products"
                className="hidden items-center gap-1 font-mono text-xs text-amber-500 transition-colors hover:text-amber-400 sm:flex"
              >
                {copy.ui.viewAllProducts}
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {localizedData.products
              .filter((p) => p.featured)
              .slice(0, 4)
              .map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 0.08}>
                  <Link href={`/products/${product.slug}`} className="cq-card block h-full">
                    <GlareHover className="h-full">
                      <SpotlightCard className="group h-full p-5">
                        <div className="cq-card-meta mb-3 flex items-center justify-between gap-2">
                          <Badge variant={product.category === "dual-spectrum-thermal" ? "cert" : "spec"}>
                            {product.categoryName}
                          </Badge>
                          <span className="font-mono text-xs font-bold text-amber-500">
                            ${product.price.toLocaleString()}
                          </span>
                        </div>
                        <div className="mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-white/[0.06] bg-white p-2">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={product.imageAlt || `${product.name} ${product.category_keyword}`}
                            title={product.imageTitle || product.name}
                            loading="lazy"
                            decoding="async"
                            width={640}
                            height={480}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <h3 className="line-clamp-1 font-mono text-xs font-bold tracking-wider text-zinc-100 transition-colors group-hover:text-amber-500">
                          {product.name}
                        </h3>
                        <p className="mt-2 line-clamp-2 font-mono text-[10px] leading-relaxed text-zinc-400">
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
      <section className="cv-auto relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                {hc.segEyebrow}
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                {hc.segTitle}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {hc.segments.map((segment, i) => {
              const Icon = segmentIcons[i] ?? Shield;
              return (
                <ScrollReveal key={segment.name} delay={i * 0.08}>
                  <SpotlightCard className="h-full p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/15 bg-amber-500/[0.04]">
                        <Icon className="h-5 w-5 text-amber-500/80" aria-hidden="true" />
                      </div>
                      <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100">
                        {segment.name}
                      </h3>
                    </div>
                    <p className="font-mono text-[11px] leading-relaxed text-zinc-400">
                      {segment.description}
                    </p>
                    <div className="mt-4 space-y-1.5">
                      {segment.painPoints.map((pain) => (
                        <div key={pain} className="flex items-start gap-2">
                          <span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-amber-500/70" />
                          <span className="font-mono text-[10px] text-zinc-400">{pain}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {segment.keyProducts.map((kp) => (
                        <span key={kp} className="rounded border border-amber-500/20 bg-amber-500/[0.04] px-2 py-0.5 font-mono text-[9px] text-amber-400">
                          {kp}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ==================== GLOBAL MARKETS ==================== */}
      <section className="cv-auto relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                {hc.mktEyebrow}
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                {hc.mktTitle}
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-400">
                {hc.mktDesc}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {hc.markets.map((market, i) => {
              const Icon = marketIcons[i] ?? Globe;
              return (
                <ScrollReveal key={market.region} delay={i * 0.08}>
                  <div className="relative h-full overflow-hidden rounded-xl border border-white/[0.06] bg-metal-card p-6">
                    <div className={cn("absolute left-0 right-0 top-0 h-1 bg-gradient-to-r", market.color)} />
                    <div className="mb-4 mt-2 flex items-center gap-3">
                      <Icon className="h-5 w-5 text-amber-500/70" aria-hidden="true" />
                      <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-100">
                        {market.region}
                      </h3>
                    </div>
                    <p className="font-mono text-[10px] text-zinc-400">{market.countries}</p>
                    <div className="mt-4 space-y-2">
                      {market.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2 rounded border border-white/[0.04] bg-white/[0.01] px-3 py-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400/80" aria-hidden="true" />
                          <span className="font-mono text-[10px] text-zinc-300">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="container"><div className="section-divider" /></div>

      {/* ==================== SOLUTIONS ==================== */}
      <section className="cv-auto relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="mb-12">
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                {hc.solEyebrow}
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                {copy.ui.industrySolutions}
              </h2>
              <p className="mt-3 max-w-xl font-mono text-xs leading-relaxed text-zinc-400">
                {hc.solDesc}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {localizedData.solutions.map((solution, i) => {
              const Icon = iconMap[solution.icon] || Shield;
              return (
                <ScrollReveal key={solution.id} delay={i * 0.06}>
                  <Link href={`/solutions/${solution.slug}`} className="block h-full">
                    <SpotlightCard className="group h-full p-5">
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-amber-500/15 bg-amber-500/[0.04]">
                        <Icon className="h-5 w-5 text-amber-500/80 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                      </div>
                      <h3 className="font-mono text-xs font-bold tracking-wider text-zinc-100 transition-colors group-hover:text-amber-500">
                        {solution.name}
                      </h3>
                      <p className="mt-2 line-clamp-3 font-mono text-[10px] leading-relaxed text-zinc-400">
                        {solution.headline}
                      </p>
                      <div className="mt-4 flex items-center gap-1 font-mono text-[10px] text-amber-500 opacity-0 transition-opacity group-hover:opacity-100">
                        {hc.exploreSol}
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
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
      <section className="cv-auto relative py-24">
        <div className="container">
          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-amber-500/15 bg-metal-card p-8 sm:p-12">
              <div className="mx-auto max-w-3xl text-center">
                <Shield className="mx-auto h-12 w-12 text-amber-500" aria-hidden="true" />
                <h2 className="mt-4 font-sans text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                  {hc.certTitle}
                </h2>
                <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-400">
                  {hc.certDesc}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">ATEX 2014/34/EU</span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">IECEx Ex d IIC T6</span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">UL 1203</span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">ISO 9001:2015</span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-xs text-emerald-400">IP68 / IP69K · C5-M</span>
                </div>
                <div className="mt-6">
                  <Link href="/certifications">
                    <Button variant="outline" size="sm" className="gap-2">
                      {copy.ui.certifications}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== CAD CTA ==================== */}
      <section className="cv-auto relative py-20">
        <div className="container">
          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-zinc-900 to-zinc-950 p-8 sm:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-2">
                <div>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.3em] text-amber-500">
                    {hc.cadEyebrow}
                  </span>
                  <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                    {hc.cadTitle}
                  </h2>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-zinc-400">
                    {hc.cadDesc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="spec-badge text-[9px]">{copy.ui.dualSpectrumThermal}</span>
                    <span className="spec-badge text-[9px]">{copy.ui.cameraHousing}</span>
                    <span className="spec-badge text-[9px]">{copy.ui.marineGrade}</span>
                    <span className="spec-badge text-[9px]">{copy.ui.accessories}</span>
                  </div>
                  <div className="mt-6">
                    <Button size="lg" className="gap-2" onClick={() => setCadDrawerOpen(true)}>
                      <HardDrive className="h-4 w-4" aria-hidden="true" />
                      {copy.ui.submitCad}
                    </Button>
                  </div>
                </div>
                <div className="hidden lg:flex lg:items-center lg:justify-center">
                  <div className="relative">
                    <div className="flex h-64 w-64 items-center justify-center rounded-2xl border-2 border-dashed border-amber-500/20 bg-amber-500/[0.02]">
                      <div className="px-4 text-center">
                        <HardDrive className="mx-auto h-16 w-16 text-amber-500/35" aria-hidden="true" />
                        <p className="mt-3 font-mono text-xs text-zinc-400">{hc.cadDrop}</p>
                      </div>
                    </div>
                    <div className="absolute -end-4 -top-4 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <div className="flex h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        <span className="font-mono text-[9px] text-emerald-400">{hc.cadTls}</span>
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
      <section className="cv-auto relative pb-24">
        <div className="container">
          <ScrollReveal>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.01] p-6 text-center">
              <div className="mb-3 flex items-center justify-center gap-2">
                <Building2 className="h-5 w-5 text-zinc-500" aria-hidden="true" />
                <Globe className="h-5 w-5 text-zinc-500" aria-hidden="true" />
              </div>
              <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-200">
                {hc.wlTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-2xl font-mono text-[11px] leading-relaxed text-zinc-400">
                {hc.wlDesc}{" "}
                <span className="text-amber-500">{hc.wlNda}</span>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== FAQ + SEO INTERNAL LINKS ==================== */}
      <section className="cv-auto relative border-t border-white/[0.06] py-24">
        <div className="container">
          <FAQPageSchema faqs={localizedFaqs} />
          <BreadcrumbListSchema
            items={[
              { name: copy.ui.homeBreadcrumb, url: `${siteConfig.url}/${locale}` },
              { name: copy.page.productsTitle, url: `${siteConfig.url}/${locale}/products` },
            ]}
          />

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-8 font-sans text-2xl font-bold tracking-tight text-zinc-100">
                {copy.faqTitle.homepage}
              </h2>
              <div className="space-y-3">
                {localizedFaqs.slice(0, 5).map((faq, i) => (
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
                  { href: "/products/exh2-dual-thermal-ptz", text: "EXH2-DualThermal-PTZ — Hydrogen Electrolyzer Ex d IIC T6 Dual-Spectrum PTZ" },
                  { href: "/products/exh2-thermal-fixed-316l", text: "EXH2-ThermalFixed-316L — Compact Fixed Germanium Thermal Ex d IIC Housing" },
                  { href: "/products/exoffshore-dual-thermal-c5m", text: "EXOffshore-DualThermal-C5M — Offshore C5-M & Ex d IIC T6 Dual-Spectrum Pan-Tilt" },
                  { href: "/products/exptz-316l-pro", text: "EXPTZ-316L Pro — 316L Stainless Steel Explosion-Proof Camera Housing" },
                  { href: "/products/exptz-pan-tilt-hd", text: "EXPTZ Pan-Tilt HD — Heavy-Duty ATEX Pan-Tilt with Thermal Payload" },
                  { href: "/products/marinepro-ss304", text: "MarinePro SS304 — C5-M Marine-Grade PTZ Camera Enclosure" },
                ]}
              />
              <SEOInternalLinks
                title={copy.ui.industrySolutions}
                links={[
                  { href: "/solutions/hydrogen-electrolyzer", text: "Hydrogen Electrolyzer & Offshore Thermal — Ex d IIC T6 Dual-Spectrum Guide" },
                  { href: "/solutions/oil-gas", text: "Oil & Gas Refinery — Zone 1 Hazardous Area Surveillance Systems" },
                  { href: "/solutions/marine-offshore", text: "Marine & Offshore Platform — Salt-Spray Proof Camera Enclosures" },
                  { href: "/solutions/border-security", text: "Border & Critical Infrastructure — NDAA-Compliant Surveillance" },
                  { href: "/solutions/chemical", text: "Chemical Processing — IP69K Washdown-Proof Camera Housings" },
                ]}
              />
              <SEOInternalLinks
                title={hc.mktLinksTitle}
                links={[
                  { href: "/articles/hydrogen-electrolyzer-dual-spectrum-thermal-ex-d-iic-guide", text: "Dual-Spectrum Thermal Ex d IIC Technical Article" },
                  { href: "/guides/atex-zone-1-vs-zone-2", text: "ATEX Zone 1 vs Zone 2 — Camera Housing Selection Guide" },
                  { href: "/certifications", text: "ATEX 2014/34/EU Certification — EU Explosion-Proof Equipment Directive" },
                  { href: "/certifications", text: "IECEx International Certification System — 35+ Country Acceptance" },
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
