"use client";

import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { useLocale } from "next-intl";

interface InternalLink {
  href: string;
  text: string;
}

interface SEOInternalLinksProps {
  title: string;
  links: InternalLink[];
  className?: string;
  locale?: string;
}

const LINK_TRANSLATIONS: Record<string, Record<string, string>> = {
  de: {
    "Full Product Catalog — Explosion-Proof & Dual-Spectrum Thermal Camera Housings": "Gesamtkatalog — Ex-geschützte & Dual-Spektrum Wärmebild-Kameragehäuse",
    "EXH2-DualThermal-PTZ — Hydrogen Electrolyzer Ex d IIC T6 Dual-Spectrum PTZ": "EXH2-DualThermal-PTZ — Dual-Spektrum-Wärmebild-PTZ (Ex d IIC T6) für H₂-Elektrolyseure",
    "EXH2-ThermalFixed-316L — Compact Fixed Germanium Thermal Ex d IIC Housing": "EXH2-ThermalFixed-316L — Kompaktes Dual-Spektrum-Festgehäuse (Ex d IIC T6)",
    "EXOffshore-DualThermal-C5M — Offshore C5-M & Ex d IIC T6 Dual-Spectrum Pan-Tilt": "EXOffshore-DualThermal-C5M — Offshore C5-M & Ex-d-IIC-T6 Schwenk-Neige-Gehäuse",
    "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified Camera Housing": "EXPTZ-316L Pro — ATEX-/IECEx-/UL-zertifiziertes 316L-Kameragehäuse",
    "EXPTZ-316L Pro — 316L Stainless Steel Explosion-Proof Camera Housing": "EXPTZ-316L Pro — Explosionsgeschütztes 316L-Edelstahl-Kameragehäuse",
    "EXPTZ-316L Pro — ATEX Zone 1 Camera Housing for Oil & Gas": "EXPTZ-316L Pro — ATEX-Zone-1-Kameragehäuse für Öl & Gas",
    "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified PTZ Camera Housing": "EXPTZ-316L Pro — ATEX-/IECEx-/UL-zertifiziertes PTZ-Kameragehäuse",
    "EXPTZ Pan-Tilt HD — Heavy-Duty ATEX Pan-Tilt with Thermal Payload": "EXPTZ Pan-Tilt HD — Schweres ATEX-Schwenk-Neige-Gehäuse für Wärmebild",
    "EXPTZ Pan-Tilt HD — Thermal/Visible Dual-Sensor for Border Security": "EXPTZ Pan-Tilt HD — Dual-Sensor Wärmebild/Optik für Perimeterschutz",
    "EXPTZ Pan-Tilt HD — SIL 2 Rated Ex d IIC T6 Pan-Tilt Unit": "EXPTZ Pan-Tilt HD — Ex-d-IIC-T6 Schwenk-Neige-Einheit mit SIL-2-Steuerung",
    "MarinePro SS304 — C5-M Marine-Grade PTZ Camera Enclosure": "MarinePro SS304 — Marine-PTZ-Kameragehäuse (Korrosionsklasse C5-M)",
    "MarinePro SS304 — C5-M Marine-Grade Enclosure for Offshore": "MarinePro SS304 — C5-M Marinegehäuse für Offshore-Anlagen",
    "Dual-Spectrum Thermal Housings — Ex d IIC T6 Hydrogen & Offshore Enclosures": "Dual-Spektrum Wärmebildgehäuse — Ex d IIC T6 für Wasserstoff & Offshore",
    "Explosion-Proof Camera Housings — ATEX/IECEx Zone 1/2 PTZ & Fixed Enclosures": "Ex-geschützte Kameragehäuse — ATEX-/IECEx-Gehäuse für Zone 1/2",
    "Marine-Grade Enclosures — C5-M Salt Spray Rated Camera Housings": "Marine-Gehäuse — Salznebelbeständige C5-M-Kameragehäuse",
    "Mounting Brackets & Accessories — 316L Stainless PTZ Mounts": "Montagehalterungen & Zubehör — 316L-Edelstahlhalterungen",
    "Hydrogen Electrolyzer & Offshore Thermal — Ex d IIC T6 Dual-Spectrum Guide": "Wasserstoff-Elektrolyse & Offshore — Ex-d-IIC-T6 Dual-Spektrum-Lösung",
    "Oil & Gas Refinery — Zone 1 Hazardous Area Surveillance Systems": "Öl- & Gasraffinerien — Überwachungssysteme für Ex-Zone 1",
    "Oil & Gas Refinery — Zone 1 ATEX Certified Surveillance": "Öl- & Gasraffinerien — ATEX-zertifizierte Zone-1-Überwachung",
    "Oil & Gas Refinery Zone 1 Surveillance — ATEX Certified": "Öl- & Gasraffinerien Zone 1 — ATEX-zertifizierte Überwachung",
    "Oil & Gas Refinery — Complete Zone 1 Surveillance Solution": "Öl- & Gasraffinerien — Vollständige Zone-1-Überwachungslösung",
    "Oil & Gas Refinery ATEX Zone 1 Surveillance — Certification Required": "Öl- & Gasraffinerien ATEX Zone 1 — Erforderliche Zulassungen",
    "Marine & Offshore Platform — Salt-Spray Proof Camera Enclosures": "Marine- & Offshore-Plattformen — Salznebelbeständige Kameragehäuse",
    "Marine & Offshore — C5-M Corrosion Rated Camera Enclosures": "Marine & Offshore — Korrosionsbeständige C5-M-Kameragehäuse",
    "Offshore Platform Marine-Grade Enclosures — C5-M Corrosion Rated": "Offshore-Plattformen — Korrosionsgeschützte C5-M-Gehäuse",
    "Offshore Platform Camera Enclosures — DNV GL Type Approval": "Offshore-Kameragehäuse — Werkstoff- & C5-M-Nachweise",
    "Border & Critical Infrastructure — NDAA-Compliant Surveillance": "Grenzschutz & Kritische Infrastruktur — NDAA-konforme Gehäuse",
    "Chemical Processing — IP69K Washdown-Proof Camera Housings": "Chemische Verfahrenstechnik — IP69K-waschfeste Kameragehäuse",
    "Chemical Plant IP69K Certified Camera Housing — CIP/SIP Washdown": "Chemieanlage IP69K-Kameragehäuse — CIP-/SIP-Hochdruckreinigung",
    "ATEX 2014/34/EU Certification — EU Explosion-Proof Equipment Directive": "ATEX 2014/34/EU — EU-Richtlinie für Explosionsschutzgeräte",
    "ATEX 2014/34/EU — EU Explosion-Proof Equipment Directive": "ATEX 2014/34/EU — EU-Richtlinie für Ex-Betriebsmittel",
    "IECEx International Certification System — 35+ Country Acceptance": "IECEx-Zertifizierungssystem — Anerkennung in über 35 Ländern",
    "IECEx Certificate — International Explosion-Proof Certification": "IECEx-Zertifikat — Internationale Ex-Zulassung",
    "UL 1203 Listed — North American Explosion-Proof Standard (NEC/CEC)": "UL 1203 — Nordamerikanischer Ex-Standard (NEC/CEC)",
    "UL 1203 Listing — North American Hazardous Location Standard": "UL 1203 — Zulassung für Ex-Bereiche in Nordamerika",
    "IP68/IP69K Ingress Protection — Submersion & High-Pressure Washdown Rated": "Schutzart IP68 / IP69K — Untertauchen & Hochdruckreinigung",
    "ATEX Zone 1 vs Zone 2 — Camera Housing Selection Guide": "ATEX Zone 1 vs. Zone 2 — Leitfaden zur Gehäuseauswahl",
    "ATEX Zone 1 vs Zone 2 Camera Housing Guide": "Leitfaden: ATEX Zone 1 vs. Zone 2 Kameragehäuse",
    "Dual-Spectrum Thermal Ex d IIC Technical Article": "Fachartikel: Dual-Spektrum Wärmebildgehäuse (Ex d IIC T6)",
    "Full Certification Documentation — ATEX/IECEx/UL/ISO — Download Compliance Package": "Vollständige Zertifizierungsdokumente — ATEX / IECEx / UL / ISO",
    "ATEX/IECEx/UL Certification Documentation — Full Technical Specs": "ATEX-/IECEx-/UL-Zertifizierung — Vollständige technische Daten",
    "ATEX/IECEx/UL Certification — Equipment Marking & Standards Explained": "ATEX / IECEx / UL — Ex-Kennzeichnung und Normen erklärt",
    "Complete Hazardous Area Product Catalog — All Models": "Vollständiger Ex-Produktkatalog — Alle Gehäusemodelle",
    "Submit Project Specifications — Request a Custom Quotation": "Projektspezifikationen einreichen — Individuelles Angebot anfordern",
    "Submit EPC Project Specifications — Get Consolidated Quotation": "EPC-Spezifikationen einreichen — Projektangebot anfordern",
    "Request Full Certification Package — Submit Your Project Specs": "Zertifikatspaket anfordern — Projektdaten übermitteln",
    "Request Custom CNC Bracket Quotation — Share Your Project Requirements": "CNC-Adapter-Angebot anfordern — Projektdaten teilen",
  },
  ar: {
    "Full Product Catalog — Explosion-Proof & Dual-Spectrum Thermal Camera Housings": "الكتالوج الكامل — أغلفة الكاميرات المقاومة للانفجار والحرارية مزدوجة الطيف",
    "EXH2-DualThermal-PTZ — Hydrogen Electrolyzer Ex d IIC T6 Dual-Spectrum PTZ": "EXH2-DualThermal-PTZ — غلاف PTZ حراري مزدوج الطيف Ex d IIC T6 لمحللات الهيدروجين",
    "EXH2-ThermalFixed-316L — Compact Fixed Germanium Thermal Ex d IIC Housing": "EXH2-ThermalFixed-316L — غلاف ثابت مدمج بجرمانيوم حراري Ex d IIC",
    "EXOffshore-DualThermal-C5M — Offshore C5-M & Ex d IIC T6 Dual-Spectrum Pan-Tilt": "EXOffshore-DualThermal-C5M — غلاف بحري حراري مزدوج الطيف C5-M وEx d IIC T6",
    "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified Camera Housing": "EXPTZ-316L Pro — غلاف كاميرا معتمد ثلاثياً وفق ATEX/IECEx/UL",
    "EXPTZ-316L Pro — 316L Stainless Steel Explosion-Proof Camera Housing": "EXPTZ-316L Pro — غلاف كاميرا مقاوم للانفجار من فولاذ 316L",
    "EXPTZ-316L Pro — ATEX Zone 1 Camera Housing for Oil & Gas": "EXPTZ-316L Pro — غلاف كاميرا ATEX للمنطقة 1 في النفط والغاز",
    "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified PTZ Camera Housing": "EXPTZ-316L Pro — غلاف كاميرا PTZ معتمد ثلاثياً وفق ATEX/IECEx/UL",
    "EXPTZ Pan-Tilt HD — Heavy-Duty ATEX Pan-Tilt with Thermal Payload": "EXPTZ Pan-Tilt HD — وحدة بان/إمالة ATEX للخدمة الشاقة مع حمولة حرارية",
    "EXPTZ Pan-Tilt HD — Thermal/Visible Dual-Sensor for Border Security": "EXPTZ Pan-Tilt HD — مستشعر مزدوج حراري/مرئي لأمن الحدود",
    "EXPTZ Pan-Tilt HD — SIL 2 Rated Ex d IIC T6 Pan-Tilt Unit": "EXPTZ Pan-Tilt HD — وحدة بان/إمالة Ex d IIC T6 مصنفة SIL 2",
    "MarinePro SS304 — C5-M Marine-Grade PTZ Camera Enclosure": "MarinePro SS304 — غلاف كاميرا PTZ بحري بتصنيف C5-M",
    "MarinePro SS304 — C5-M Marine-Grade Enclosure for Offshore": "MarinePro SS304 — غلاف بحري C5-M للمنشآت البحرية",
    "Dual-Spectrum Thermal Housings — Ex d IIC T6 Hydrogen & Offshore Enclosures": "الأغلفة الحرارية مزدوجة الطيف — Ex d IIC T6 للهيدروجين والمنصات البحرية",
    "Explosion-Proof Camera Housings — ATEX/IECEx Zone 1/2 PTZ & Fixed Enclosures": "أغلفة الكاميرات المقاومة للانفجار — ATEX/IECEx للمنطقتين 1 و2",
    "Marine-Grade Enclosures — C5-M Salt Spray Rated Camera Housings": "الأغلفة البحرية — أغلفة كاميرات مقاومة لرذاذ الملح C5-M",
    "Mounting Brackets & Accessories — 316L Stainless PTZ Mounts": "حوامل وملحقات التثبيت — حوامل فولاذ 316L",
    "Hydrogen Electrolyzer & Offshore Thermal — Ex d IIC T6 Dual-Spectrum Guide": "محللات الهيدروجين والمنصات البحرية — حلول حرارية مزدوجة الطيف Ex d IIC T6",
    "Oil & Gas Refinery — Zone 1 Hazardous Area Surveillance Systems": "مصافي النفط والغاز — أنظمة مراقبة المناطق الخطرة Zone 1",
    "Oil & Gas Refinery — Zone 1 ATEX Certified Surveillance": "مصافي النفط والغاز — مراقبة Zone 1 معتمدة ATEX",
    "Oil & Gas Refinery Zone 1 Surveillance — ATEX Certified": "مراقبة المنطقة 1 في مصافي النفط والغاز — معتمدة ATEX",
    "Oil & Gas Refinery — Complete Zone 1 Surveillance Solution": "مصافي النفط والغاز — حل مراقبة كامل للمنطقة 1",
    "Oil & Gas Refinery ATEX Zone 1 Surveillance — Certification Required": "مراقبة المنطقة 1 في مصافي النفط والغاز وفق ATEX — الاعتماد مطلوب",
    "Marine & Offshore Platform — Salt-Spray Proof Camera Enclosures": "المنصات البحرية — أغلفة كاميرات مقاومة لرذاذ الملح",
    "Marine & Offshore — C5-M Corrosion Rated Camera Enclosures": "البحري والمنصات — أغلفة كاميرات مقاومة للتآكل C5-M",
    "Offshore Platform Marine-Grade Enclosures — C5-M Corrosion Rated": "أغلفة بحرية للمنصات — مصنفة لمقاومة التآكل C5-M",
    "Offshore Platform Camera Enclosures — DNV GL Type Approval": "أغلفة كاميرات المنصات البحرية — اعتماد بحري C5-M",
    "Border & Critical Infrastructure — NDAA-Compliant Surveillance": "الحدود والبنية التحتية الحيوية — مراقبة متوافقة مع NDAA",
    "Chemical Processing — IP69K Washdown-Proof Camera Housings": "المعالجة الكيميائية — أغلفة كاميرات مقاومة للغسل IP69K",
    "Chemical Plant IP69K Certified Camera Housing — CIP/SIP Washdown": "غلاف كاميرا معتمد IP69K للمصانع الكيميائية — غسل CIP/SIP",
    "ATEX 2014/34/EU Certification — EU Explosion-Proof Equipment Directive": "اعتماد ATEX 2014/34/EU — توجيه المعدات المقاومة للانفجار",
    "ATEX 2014/34/EU — EU Explosion-Proof Equipment Directive": "ATEX 2014/34/EU — توجيه الاتحاد الأوروبي للمعدات المقاومة للانفجار",
    "IECEx International Certification System — 35+ Country Acceptance": "نظام اعتماد IECEx الدولي — مقبول في أكثر من 35 دولة",
    "IECEx Certificate — International Explosion-Proof Certification": "شهادة IECEx — اعتماد دولي للمعدات المقاومة للانفجار",
    "UL 1203 Listed — North American Explosion-Proof Standard (NEC/CEC)": "معيار UL 1203 — معيار أمريكا الشمالية للمناطق الخطرة",
    "UL 1203 Listing — North American Hazardous Location Standard": "إدراج UL 1203 — معيار أمريكا الشمالية للمواقع الخطرة",
    "IP68/IP69K Ingress Protection — Submersion & High-Pressure Washdown Rated": "حماية الدخول IP68/IP69K — الغمر والغسل عالي الضغط",
    "ATEX Zone 1 vs Zone 2 — Camera Housing Selection Guide": "ATEX: المنطقة 1 مقابل المنطقة 2 — دليل اختيار غلاف الكاميرا",
    "ATEX Zone 1 vs Zone 2 Camera Housing Guide": "دليل أغلفة الكاميرات ATEX للمنطقة 1 مقابل المنطقة 2",
    "Dual-Spectrum Thermal Ex d IIC Technical Article": "مقال فني: أغلفة التصوير الحراري مزدوج الطيف Ex d IIC T6",
    "Full Certification Documentation — ATEX/IECEx/UL/ISO — Download Compliance Package": "وثائق الاعتماد الكاملة — ATEX/IECEx/UL/ISO",
    "ATEX/IECEx/UL Certification Documentation — Full Technical Specs": "وثائق اعتماد ATEX/IECEx/UL — المواصفات الفنية الكاملة",
    "ATEX/IECEx/UL Certification — Equipment Marking & Standards Explained": "اعتماد ATEX/IECEx/UL — شرح وسم المعدات والمعايير",
    "Complete Hazardous Area Product Catalog — All Models": "كتالوج منتجات المناطق الخطرة الكامل — جميع الطرازات",
    "Submit Project Specifications — Request a Custom Quotation": "إرسال مواصفات المشروع — طلب عرض سعر مخصص",
    "Submit EPC Project Specifications — Get Consolidated Quotation": "إرسال مواصفات مشروع EPC — الحصول على عرض سعر موحد",
    "Request Full Certification Package — Submit Your Project Specs": "طلب حزمة الاعتماد الكاملة — أرسلوا مواصفات المشروع",
    "Request Custom CNC Bracket Quotation — Share Your Project Requirements": "طلب عرض حوامل CNC مخصصة — أرسلوا متطلبات المشروع",
  },
  es: {
    "Full Product Catalog — Explosion-Proof & Dual-Spectrum Thermal Camera Housings": "Catálogo completo — carcasas antideflagrantes y térmicas de doble espectro",
    "EXH2-DualThermal-PTZ — Hydrogen Electrolyzer Ex d IIC T6 Dual-Spectrum PTZ": "EXH2-DualThermal-PTZ — PTZ térmica doble espectro Ex d IIC T6 para hidrógeno",
    "EXH2-ThermalFixed-316L — Compact Fixed Germanium Thermal Ex d IIC Housing": "EXH2-ThermalFixed-316L — Carcasa fija compacta térmica de germanio Ex d IIC",
    "EXOffshore-DualThermal-C5M — Offshore C5-M & Ex d IIC T6 Dual-Spectrum Pan-Tilt": "EXOffshore-DualThermal-C5M — Pan-tilt offshore C5-M y Ex d IIC T6 doble espectro",
    "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified Camera Housing": "EXPTZ-316L Pro — carcasa con triple certificación ATEX/IECEx/UL",
    "EXPTZ-316L Pro — 316L Stainless Steel Explosion-Proof Camera Housing": "EXPTZ-316L Pro — carcasa antideflagrante de acero inoxidable 316L",
    "EXPTZ-316L Pro — ATEX Zone 1 Camera Housing for Oil & Gas": "EXPTZ-316L Pro — carcasa ATEX Zone 1 para petróleo y gas",
    "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified PTZ Camera Housing": "EXPTZ-316L Pro — carcasa PTZ con triple certificación ATEX/IECEx/UL",
    "EXPTZ Pan-Tilt HD — Heavy-Duty ATEX Pan-Tilt with Thermal Payload": "EXPTZ Pan-Tilt HD — unidad pan-tilt ATEX reforzada con carga térmica",
    "EXPTZ Pan-Tilt HD — Thermal/Visible Dual-Sensor for Border Security": "EXPTZ Pan-Tilt HD — doble sensor térmico/visible para seguridad fronteriza",
    "EXPTZ Pan-Tilt HD — SIL 2 Rated Ex d IIC T6 Pan-Tilt Unit": "EXPTZ Pan-Tilt HD — unidad pan-tilt Ex d IIC T6 con clasificación SIL 2",
    "MarinePro SS304 — C5-M Marine-Grade PTZ Camera Enclosure": "MarinePro SS304 — carcasa PTZ marina con clasificación C5-M",
    "MarinePro SS304 — C5-M Marine-Grade Enclosure for Offshore": "MarinePro SS304 — carcasa marina C5-M para instalaciones offshore",
    "Dual-Spectrum Thermal Housings — Ex d IIC T6 Hydrogen & Offshore Enclosures": "Carcasas térmicas doble espectro — Ex d IIC T6 para hidrógeno y offshore",
    "Explosion-Proof Camera Housings — ATEX/IECEx Zone 1/2 PTZ & Fixed Enclosures": "Carcasas antideflagrantes — ATEX/IECEx para áreas Zone 1/2",
    "Marine-Grade Enclosures — C5-M Salt Spray Rated Camera Housings": "Carcasas marinas — resistentes a niebla salina C5-M",
    "Mounting Brackets & Accessories — 316L Stainless PTZ Mounts": "Soportes y accesorios — soportes PTZ en acero 316L",
    "Hydrogen Electrolyzer & Offshore Thermal — Ex d IIC T6 Dual-Spectrum Guide": "Electrolizadores de hidrógeno y offshore — solución térmica Ex d IIC T6",
    "Oil & Gas Refinery — Zone 1 Hazardous Area Surveillance Systems": "Refinerías de petróleo y gas — vigilancia de áreas peligrosas Zone 1",
    "Oil & Gas Refinery — Zone 1 ATEX Certified Surveillance": "Refinerías de petróleo y gas — vigilancia Zone 1 certificada ATEX",
    "Oil & Gas Refinery Zone 1 Surveillance — ATEX Certified": "Vigilancia Zone 1 en refinerías de petróleo y gas — certificación ATEX",
    "Oil & Gas Refinery — Complete Zone 1 Surveillance Solution": "Refinerías de petróleo y gas — solución completa de vigilancia Zone 1",
    "Oil & Gas Refinery ATEX Zone 1 Surveillance — Certification Required": "Vigilancia ATEX Zone 1 en refinerías de petróleo y gas",
    "Marine & Offshore Platform — Salt-Spray Proof Camera Enclosures": "Plataformas marinas y offshore — carcasas resistentes a la niebla salina",
    "Marine & Offshore — C5-M Corrosion Rated Camera Enclosures": "Marino y offshore — carcasas resistentes a la corrosión C5-M",
    "Offshore Platform Marine-Grade Enclosures — C5-M Corrosion Rated": "Carcasas marinas para plataformas offshore — clasificación C5-M",
    "Offshore Platform Camera Enclosures — DNV GL Type Approval": "Carcasas de cámara para plataformas offshore — trazabilidad marina",
    "Border & Critical Infrastructure — NDAA-Compliant Surveillance": "Fronteras e infraestructuras críticas — vigilancia conforme con NDAA",
    "Chemical Processing — IP69K Washdown-Proof Camera Housings": "Procesamiento químico — carcasas resistentes al lavado IP69K",
    "Chemical Plant IP69K Certified Camera Housing — CIP/SIP Washdown": "Carcasa de cámara IP69K para plantas químicas — lavado CIP/SIP",
    "ATEX 2014/34/EU Certification — EU Explosion-Proof Equipment Directive": "Certificación ATEX 2014/34/UE — directiva europea de equipos antideflagrantes",
    "ATEX 2014/34/EU — EU Explosion-Proof Equipment Directive": "ATEX 2014/34/UE — directiva europea de equipos antideflagrantes",
    "IECEx International Certification System — 35+ Country Acceptance": "Sistema internacional IECEx — aceptado en más de 35 países",
    "IECEx Certificate — International Explosion-Proof Certification": "Certificado IECEx — certificación internacional antideflagrante",
    "UL 1203 Listed — North American Explosion-Proof Standard (NEC/CEC)": "Norma UL 1203 — estándar norteamericano antideflagrante (NEC/CEC)",
    "UL 1203 Listing — North American Hazardous Location Standard": "Listado UL 1203 — norma norteamericana para ubicaciones peligrosas",
    "IP68/IP69K Ingress Protection — Submersion & High-Pressure Washdown Rated": "Protección IP68/IP69K — inmersión y lavado a alta presión",
    "ATEX Zone 1 vs Zone 2 — Camera Housing Selection Guide": "ATEX Zone 1 frente a Zone 2 — guía de selección de carcasas",
    "ATEX Zone 1 vs Zone 2 Camera Housing Guide": "Guía de carcasas ATEX: Zone 1 frente a Zone 2",
    "Dual-Spectrum Thermal Ex d IIC Technical Article": "Artículo técnico: carcasas térmicas doble espectro Ex d IIC T6",
    "Full Certification Documentation — ATEX/IECEx/UL/ISO — Download Compliance Package": "Documentación completa — ATEX/IECEx/UL/ISO",
    "ATEX/IECEx/UL Certification Documentation — Full Technical Specs": "Documentación ATEX/IECEx/UL — especificaciones técnicas completas",
    "ATEX/IECEx/UL Certification — Equipment Marking & Standards Explained": "Certificación ATEX/IECEx/UL — marcado del equipo y normas explicados",
    "Complete Hazardous Area Product Catalog — All Models": "Catálogo completo para áreas peligrosas — todos los modelos",
    "Submit Project Specifications — Request a Custom Quotation": "Enviar especificaciones — solicitar cotización personalizada",
    "Submit EPC Project Specifications — Get Consolidated Quotation": "Enviar especificaciones del proyecto EPC — obtener cotización consolidada",
    "Request Full Certification Package — Submit Your Project Specs": "Solicitar el paquete completo de certificación — enviar especificaciones",
    "Request Custom CNC Bracket Quotation — Share Your Project Requirements": "Solicitar cotización de soportes CNC — comparta los requisitos del proyecto",
  },
  ru: {
    "Full Product Catalog — Explosion-Proof & Dual-Spectrum Thermal Camera Housings": "Полный каталог — взрывозащищённые и двухспектральные тепловизионные корпуса",
    "EXH2-DualThermal-PTZ — Hydrogen Electrolyzer Ex d IIC T6 Dual-Spectrum PTZ": "EXH2-DualThermal-PTZ — двухспектральный PTZ-корпус Ex d IIC T6 для электролизёров H₂",
    "EXH2-ThermalFixed-316L — Compact Fixed Germanium Thermal Ex d IIC Housing": "EXH2-ThermalFixed-316L — компактный фиксированный тепловизионный корпус Ex d IIC",
    "EXOffshore-DualThermal-C5M — Offshore C5-M & Ex d IIC T6 Dual-Spectrum Pan-Tilt": "EXOffshore-DualThermal-C5M — морской поворотный корпус C5-M и Ex d IIC T6",
    "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified Camera Housing": "EXPTZ-316L Pro — корпус камеры с тройной сертификацией ATEX/IECEx/UL",
    "EXPTZ-316L Pro — 316L Stainless Steel Explosion-Proof Camera Housing": "EXPTZ-316L Pro — взрывозащищённый корпус камеры из стали 316L",
    "EXPTZ-316L Pro — ATEX Zone 1 Camera Housing for Oil & Gas": "EXPTZ-316L Pro — корпус камеры ATEX Zone 1 для нефтегазовой отрасли",
    "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified PTZ Camera Housing": "EXPTZ-316L Pro — корпус PTZ-камеры с сертификацией ATEX/IECEx/UL",
    "EXPTZ Pan-Tilt HD — Heavy-Duty ATEX Pan-Tilt with Thermal Payload": "EXPTZ Pan-Tilt HD — усиленный поворотный блок ATEX с тепловизионной нагрузкой",
    "EXPTZ Pan-Tilt HD — Thermal/Visible Dual-Sensor for Border Security": "EXPTZ Pan-Tilt HD — двойной тепловизионный/видимый сенсор для охраны границ",
    "EXPTZ Pan-Tilt HD — SIL 2 Rated Ex d IIC T6 Pan-Tilt Unit": "EXPTZ Pan-Tilt HD — поворотный блок Ex d IIC T6 с рейтингом SIL 2",
    "MarinePro SS304 — C5-M Marine-Grade PTZ Camera Enclosure": "MarinePro SS304 — морской корпус PTZ-камеры с рейтингом C5-M",
    "MarinePro SS304 — C5-M Marine-Grade Enclosure for Offshore": "MarinePro SS304 — морской корпус C5-M для шельфовых объектов",
    "Dual-Spectrum Thermal Housings — Ex d IIC T6 Hydrogen & Offshore Enclosures": "Двухспектральные тепловизионные корпуса — Ex d IIC T6 для водорода и шельфа",
    "Explosion-Proof Camera Housings — ATEX/IECEx Zone 1/2 PTZ & Fixed Enclosures": "Взрывозащищённые корпуса камер — ATEX/IECEx для Zone 1/2",
    "Marine-Grade Enclosures — C5-M Salt Spray Rated Camera Housings": "Морские корпуса камер — стойкость к соляному туману C5-M",
    "Mounting Brackets & Accessories — 316L Stainless PTZ Mounts": "Монтажные кронштейны и аксессуары — нержавеющая сталь 316L",
    "Hydrogen Electrolyzer & Offshore Thermal — Ex d IIC T6 Dual-Spectrum Guide": "Водородные электролизёры и шельф — двухспектральная тепловизия Ex d IIC T6",
    "Oil & Gas Refinery — Zone 1 Hazardous Area Surveillance Systems": "Нефтегазовые НПЗ — системы наблюдения опасной зоны Zone 1",
    "Oil & Gas Refinery — Zone 1 ATEX Certified Surveillance": "Нефтегазовые НПЗ — наблюдение Zone 1 с сертификацией ATEX",
    "Oil & Gas Refinery Zone 1 Surveillance — ATEX Certified": "Наблюдение Zone 1 на НПЗ — сертификация ATEX",
    "Oil & Gas Refinery — Complete Zone 1 Surveillance Solution": "Нефтегазовые НПЗ — полное решение наблюдения Zone 1",
    "Oil & Gas Refinery ATEX Zone 1 Surveillance — Certification Required": "Наблюдение ATEX Zone 1 на НПЗ — требования сертификации",
    "Marine & Offshore Platform — Salt-Spray Proof Camera Enclosures": "Морские платформы — корпуса камер, устойчивые к соляному туману",
    "Marine & Offshore — C5-M Corrosion Rated Camera Enclosures": "Морские и шельфовые объекты — корпуса с классом C5-M",
    "Offshore Platform Marine-Grade Enclosures — C5-M Corrosion Rated": "Морские корпуса для шельфовых платформ — класс C5-M",
    "Offshore Platform Camera Enclosures — DNV GL Type Approval": "Корпуса камер для морских платформ — морская сертификация",
    "Border & Critical Infrastructure — NDAA-Compliant Surveillance": "Границы и критическая инфраструктура — соответствие NDAA",
    "Chemical Processing — IP69K Washdown-Proof Camera Housings": "Химическая отрасль — корпуса камер с защитой от мойки IP69K",
    "Chemical Plant IP69K Certified Camera Housing — CIP/SIP Washdown": "Корпус камеры IP69K для химзаводов — мойка CIP/SIP",
    "ATEX 2014/34/EU Certification — EU Explosion-Proof Equipment Directive": "Сертификация ATEX 2014/34/EU — директива ЕС для Ex-оборудования",
    "ATEX 2014/34/EU — EU Explosion-Proof Equipment Directive": "ATEX 2014/34/EU — директива ЕС для взрывозащищённого оборудования",
    "IECEx International Certification System — 35+ Country Acceptance": "Международная система IECEx — признание более чем в 35 странах",
    "IECEx Certificate — International Explosion-Proof Certification": "Сертификат IECEx — международная сертификация взрывозащиты",
    "UL 1203 Listed — North American Explosion-Proof Standard (NEC/CEC)": "Стандарт UL 1203 — североамериканская взрывозащита (NEC/CEC)",
    "UL 1203 Listing — North American Hazardous Location Standard": "Внесение в UL 1203 — североамериканский стандарт опасных зон",
    "IP68/IP69K Ingress Protection — Submersion & High-Pressure Washdown Rated": "Защита IP68/IP69K — погружение и мойка высокого давления",
    "ATEX Zone 1 vs Zone 2 — Camera Housing Selection Guide": "ATEX: зона 1 и зона 2 — руководство по выбору корпуса",
    "ATEX Zone 1 vs Zone 2 Camera Housing Guide": "Руководство по корпусам ATEX: зона 1 и зона 2",
    "Dual-Spectrum Thermal Ex d IIC Technical Article": "Техническая статья: двухспектральные тепловизионные корпуса Ex d IIC T6",
    "Full Certification Documentation — ATEX/IECEx/UL/ISO — Download Compliance Package": "Полный комплект сертификатов — ATEX/IECEx/UL/ISO",
    "ATEX/IECEx/UL Certification Documentation — Full Technical Specs": "Документы ATEX/IECEx/UL — полные технические характеристики",
    "ATEX/IECEx/UL Certification — Equipment Marking & Standards Explained": "Сертификация ATEX/IECEx/UL — маркировка и стандарты",
    "Complete Hazardous Area Product Catalog — All Models": "Полный каталог оборудования для опасных зон — все модели",
    "Submit Project Specifications — Request a Custom Quotation": "Передать спецификации проекта — запросить расчёт",
    "Submit EPC Project Specifications — Get Consolidated Quotation": "Передать спецификации EPC-проекта — получить сводный расчёт",
    "Request Full Certification Package — Submit Your Project Specs": "Запросить полный пакет сертификатов — передать спецификации",
    "Request Custom CNC Bracket Quotation — Share Your Project Requirements": "Запросить расчёт CNC-кронштейна — передать требования проекта",
  },
};

function localizedLinkText(text: string, locale?: string) {
  if (!locale || locale === "en") return text;
  return LINK_TRANSLATIONS[locale]?.[text] ?? text;
}

export function SEOInternalLinks({ title, links, className = "", locale }: SEOInternalLinksProps) {
  const activeLocale = useLocale();
  const currentLocale = locale ?? activeLocale;
  if (links.length === 0) return null;

  return (
    <section className={className}>
      <h2 className="mb-3 font-mono text-xs font-bold tracking-wider text-zinc-400">
        {title}
      </h2>
      <div className="grid gap-1.5">
        {links.map((link) => (
          <Link
            key={`${link.href}-${link.text}`}
            href={link.href}
            className="group flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.01] px-3 py-2 transition-all hover:border-amber-500/15 hover:bg-amber-500/[0.02]"
          >
            <span className="font-mono text-[10px] text-zinc-400 transition-colors group-hover:text-zinc-200">
              {localizedLinkText(link.text, currentLocale)}
            </span>
            <ArrowRight className="h-3 w-3 shrink-0 text-zinc-600 opacity-0 transition-all group-hover:text-amber-500 group-hover:opacity-100" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
