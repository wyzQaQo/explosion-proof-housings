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

function localizedLinkText(text: string, href: string, locale?: string) {
  if (!locale || locale === "en") return text;
  const translations: Record<string, Record<string, string>> = {
    ar: {
      "Full Product Catalog — Explosion-Proof Camera Housing, Lights, Junction Boxes & Cable Glands": "كتالوج المنتجات الكامل — أغلفة كاميرات مقاومة للانفجار ومصابيح وصناديق توصيل ومداخل كبل",
      "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified Camera Housing": "EXPTZ-316L Pro — غلاف كاميرا معتمد ثلاثياً وفق ATEX/IECEx/UL",
      "EXLight LED-100W — ATEX 100W Explosion-Proof LED Floodlight": "EXLight LED-100W — كشاف LED مقاوم للانفجار بقدرة 100W ومعتمد ATEX",
      "EXCG-316L M25 — Ex d/Ex e Cable Gland for Hazardous Areas": "EXCG-316L M25 — مُدخل كبل Ex d/Ex e للمناطق الخطرة",
      "Oil & Gas Refinery Zone 1 Surveillance — ATEX Certified": "مراقبة المنطقة 1 في مصافي النفط والغاز — معتمدة ATEX",
      "Offshore Platform Marine-Grade Enclosures — C5-M Corrosion Rated": "أغلفة بحرية للمنصات offshore — مصنفة لمقاومة التآكل C5-M",
      "Full Certification Documentation — ATEX/IECEx/UL/ISO — Download Compliance Package": "وثائق الاعتماد الكاملة — ATEX/IECEx/UL/ISO — تنزيل حزمة الامتثال",
      "Complete Product Catalog — 12 Models Across 4 Categories": "كتالوج المنتجات الكامل — 12 طرازاً ضمن 4 فئات",
      "Submit EPC Project Specifications — Get Consolidated Quotation": "إرسال مواصفات مشروع EPC — الحصول على عرض سعر موحد",
      "ATEX/IECEx/UL Certification Documentation — Full Technical Specs": "وثائق اعتماد ATEX/IECEx/UL — المواصفات الفنية الكاملة",
      "Complete Hazardous Area Product Catalog — All 12 Models": "كتالوج منتجات المناطق الخطرة الكامل — جميع الطرازات الـ12",
      "Submit Project Specifications — Request a Custom Quotation": "إرسال مواصفات المشروع — طلب عرض سعر مخصص",
      "ATEX/IECEx/UL Certification — Equipment Marking & Standards Explained": "اعتماد ATEX/IECEx/UL — شرح وسم المعدات والمعايير",
      "ATEX Zone 1 vs Zone 2 — Camera Housing Selection Guide": "ATEX: المنطقة 1 مقابل المنطقة 2 — دليل اختيار غلاف الكاميرا",
      "Explosion-Proof Camera Housing for Axis PTZ — 316L Compatibility Guide": "غلاف كاميرا مقاوم للانفجار لكاميرا Axis PTZ — دليل التوافق 316L",
    },
    es: {
      "Full Product Catalog — Explosion-Proof Camera Housing, Lights, Junction Boxes & Cable Glands": "Catálogo completo — carcasas de cámara antideflagrantes, luces, cajas de conexiones y prensaestopas",
      "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified Camera Housing": "EXPTZ-316L Pro — carcasa de cámara con triple certificación ATEX/IECEx/UL",
      "EXLight LED-100W — ATEX 100W Explosion-Proof LED Floodlight": "EXLight LED-100W — proyector LED antideflagrante ATEX de 100W",
      "EXCG-316L M25 — Ex d/Ex e Cable Gland for Hazardous Areas": "EXCG-316L M25 — prensaestopas Ex d/Ex e para áreas peligrosas",
      "Oil & Gas Refinery Zone 1 Surveillance — ATEX Certified": "Vigilancia Zone 1 en refinerías de petróleo y gas — certificación ATEX",
      "Offshore Platform Marine-Grade Enclosures — C5-M Corrosion Rated": "Carcasas marinas para plataformas offshore — resistencia a la corrosión C5-M",
      "Full Certification Documentation — ATEX/IECEx/UL/ISO — Download Compliance Package": "Documentación completa — ATEX/IECEx/UL/ISO — descargar paquete de cumplimiento",
      "Complete Product Catalog — 12 Models Across 4 Categories": "Catálogo completo — 12 modelos en 4 categorías",
      "Submit EPC Project Specifications — Get Consolidated Quotation": "Enviar especificaciones del proyecto EPC — obtener cotización consolidada",
      "ATEX/IECEx/UL Certification Documentation — Full Technical Specs": "Documentación ATEX/IECEx/UL — especificaciones técnicas completas",
      "Complete Hazardous Area Product Catalog — All 12 Models": "Catálogo completo para áreas peligrosas — los 12 modelos",
      "Submit Project Specifications — Request a Custom Quotation": "Enviar especificaciones — solicitar cotización personalizada",
      "ATEX/IECEx/UL Certification — Equipment Marking & Standards Explained": "Certificación ATEX/IECEx/UL — marcado del equipo y normas explicados",
      "ATEX Zone 1 vs Zone 2 — Camera Housing Selection Guide": "ATEX Zone 1 frente a Zone 2 — guía de selección de carcasas",
      "Explosion-Proof Camera Housing for Axis PTZ — 316L Compatibility Guide": "Carcasa de cámara a prueba de explosión para Axis PTZ — guía de compatibilidad 316L",
    },
    ru: {
      "Full Product Catalog — Explosion-Proof Camera Housing, Lights, Junction Boxes & Cable Glands": "Полный каталог — взрывозащищённые корпуса камер, светильники, коробки и кабельные вводы",
      "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified Camera Housing": "EXPTZ-316L Pro — корпус камеры с тройной сертификацией ATEX/IECEx/UL",
      "EXLight LED-100W — ATEX 100W Explosion-Proof LED Floodlight": "EXLight LED-100W — взрывозащищённый LED-прожектор ATEX 100W",
      "EXCG-316L M25 — Ex d/Ex e Cable Gland for Hazardous Areas": "EXCG-316L M25 — кабельный ввод Ex d/Ex e для опасных зон",
      "Oil & Gas Refinery Zone 1 Surveillance — ATEX Certified": "Наблюдение Zone 1 на НПЗ — сертификация ATEX",
      "Offshore Platform Marine-Grade Enclosures — C5-M Corrosion Rated": "Морские корпуса для офшорных платформ — коррозионная стойкость C5-M",
      "Full Certification Documentation — ATEX/IECEx/UL/ISO — Download Compliance Package": "Полный комплект документов — ATEX/IECEx/UL/ISO — скачать пакет соответствия",
      "Complete Product Catalog — 12 Models Across 4 Categories": "Полный каталог — 12 моделей в 4 категориях",
      "Submit EPC Project Specifications — Get Consolidated Quotation": "Передать спецификации EPC-проекта — получить сводный расчёт",
      "ATEX/IECEx/UL Certification Documentation — Full Technical Specs": "Документы ATEX/IECEx/UL — полный комплект характеристик",
      "Complete Hazardous Area Product Catalog — All 12 Models": "Полный каталог оборудования опасных зон — все 12 моделей",
      "Submit Project Specifications — Request a Custom Quotation": "Передать спецификации проекта — запросить индивидуальный расчёт",
      "ATEX/IECEx/UL Certification — Equipment Marking & Standards Explained": "Сертификация ATEX/IECEx/UL — маркировка оборудования и стандарты",
      "ATEX Zone 1 vs Zone 2 — Camera Housing Selection Guide": "ATEX: зона 1 и зона 2 — руководство по выбору корпуса камеры",
      "Explosion-Proof Camera Housing for Axis PTZ — 316L Compatibility Guide": "Взрывозащищённый корпус камеры для Axis PTZ — руководство по совместимости 316L",
    },
  };
  const extra: Record<string, [string, string, string]> = {
    "EXPTZ Pan-Tilt HD — SIL 2 Rated Ex d IIC T6 Pan-Tilt Unit": ["EXPTZ Pan-Tilt HD — وحدة بان/إمالة Ex d IIC T6 مصنفة SIL 2", "EXPTZ Pan-Tilt HD — unidad pan-tilt Ex d IIC T6 con clasificación SIL 2", "EXPTZ Pan-Tilt HD — поворотно-наклонный блок Ex d IIC T6 с рейтингом SIL 2"],
    "EXLight LED-100W — ATEX/IECEx Explosion-Proof LED Floodlight": ["EXLight LED-100W — كشاف LED مقاوم للانفجار معتمد ATEX/IECEx", "EXLight LED-100W — proyector LED antideflagrante certificado ATEX/IECEx", "EXLight LED-100W — взрывозащищённый LED-прожектор с ATEX/IECEx"],
    "EXJB-316L 6-Way — Ex e Certified Junction Box": ["EXJB-316L 6-Way — صندوق توصيل Ex e معتمد", "EXJB-316L 6-Way — caja de conexiones Ex e certificada", "EXJB-316L 6-Way — сертифицированная соединительная коробка Ex e"],
    "Oil & Gas Refinery ATEX Zone 1 Surveillance — Certification Required": ["مراقبة المنطقة 1 في مصافي النفط والغاز وفق ATEX — الاعتماد مطلوب", "Vigilancia ATEX Zone 1 en refinerías de petróleo y gas — certificación requerida", "Наблюдение ATEX Zone 1 на НПЗ — требуется сертификация"],
    "Offshore Platform Camera Enclosures — DNV GL Type Approval": ["أغلفة كاميرات المنصات البحرية — اعتماد النوع DNV GL", "Carcasas de cámara para plataformas offshore — homologación de tipo DNV GL", "Корпуса камер для морских платформ — типовое одобрение DNV GL"],
    "Chemical Plant IP69K Certified Camera Housing — CIP/SIP Washdown": ["غلاف كاميرا معتمد IP69K للمصانع الكيميائية — غسل CIP/SIP", "Carcasa de cámara IP69K para plantas químicas — lavado CIP/SIP", "Корпус камеры IP69K для химического завода — мойка CIP/SIP"],
    "EXPTZ-316L Pro — 316L Stainless Steel Explosion-Proof Camera Housing": ["EXPTZ-316L Pro — غلاف كاميرا مقاوم للانفجار من فولاذ 316L", "EXPTZ-316L Pro — carcasa de cámara antideflagrante de acero inoxidable 316L", "EXPTZ-316L Pro — взрывозащищённый корпус камеры из нержавеющей стали 316L"],
    "EXPTZ Pan-Tilt HD — Heavy-Duty ATEX Pan-Tilt with Thermal Payload": ["EXPTZ Pan-Tilt HD — وحدة بان/إمالة ATEX للخدمة الشاقة مع حمولة حرارية", "EXPTZ Pan-Tilt HD — unidad pan-tilt ATEX reforzada con carga térmica", "EXPTZ Pan-Tilt HD — усиленный блок ATEX с тепловой полезной нагрузкой"],
    "EXJB-316L 6-Way — Ex e Hazardous Area Junction Box": ["EXJB-316L 6-Way — صندوق توصيل Ex e للمناطق الخطرة", "EXJB-316L 6-Way — caja de conexiones Ex e para áreas peligrosas", "EXJB-316L 6-Way — коробка Ex e для опасных зон"],
    "MarinePro SS304 — C5-M Marine-Grade PTZ Camera Enclosure": ["MarinePro SS304 — غلاف كاميرا PTZ بحري بتصنيف C5-M", "MarinePro SS304 — carcasa PTZ marina con clasificación C5-M", "MarinePro SS304 — морской корпус PTZ-камеры с рейтингом C5-M"],
    "Oil & Gas Refinery — Zone 1 Hazardous Area Surveillance Systems": ["مصافي النفط والغاز — أنظمة مراقبة المناطق الخطرة Zone 1", "Refinerías de petróleo y gas — sistemas de vigilancia de áreas peligrosas Zone 1", "Нефтяные и газовые НПЗ — системы наблюдения опасной зоны Zone 1"],
    "Marine & Offshore Platform — Salt-Spray Proof Camera Enclosures": ["المنصات البحرية وoffshore — أغلفة كاميرات مقاومة لرذاذ الملح", "Plataformas marinas y offshore — carcasas resistentes a la niebla salina", "Морские и офшорные платформы — корпуса камер, устойчивые к соляному туману"],
    "Border & Critical Infrastructure — NDAA-Compliant Surveillance": ["الحدود والبنية التحتية الحيوية — مراقبة متوافقة مع NDAA", "Fronteras e infraestructuras críticas — vigilancia conforme con NDAA", "Границы и критическая инфраструктура — наблюдение по требованиям NDAA"],
    "Chemical Processing — IP69K Washdown-Proof Camera Housings": ["المعالجة الكيميائية — أغلفة كاميرات مقاومة للغسل IP69K", "Procesamiento químico — carcasas resistentes al lavado IP69K", "Химическое производство — корпуса камер, устойчивые к мойке IP69K"],
    "ATEX 2014/34/EU Certification — EU Explosion-Proof Equipment Directive": ["اعتماد ATEX 2014/34/EU — توجيه المعدات المقاومة للانفجار في الاتحاد الأوروبي", "Certificación ATEX 2014/34/UE — directiva europea de equipos antideflagrantes", "Сертификация ATEX 2014/34/EU — директива ЕС для взрывозащищённого оборудования"],
    "IECEx International Certification System — 35+ Country Acceptance": ["نظام اعتماد IECEx الدولي — مقبول في أكثر من 35 دولة", "Sistema internacional IECEx — aceptado en más de 35 países", "Международная система IECEx — признание более чем в 35 странах"],
    "UL 1203 Listed — North American Explosion-Proof Standard (NEC/CEC)": ["مدرج وفق UL 1203 — معيار أمريكا الشمالية للمعدات المقاومة للانفجار (NEC/CEC)", "Listado UL 1203 — norma norteamericana antideflagrante (NEC/CEC)", "Внесено в UL 1203 — североамериканский стандарт взрывозащиты (NEC/CEC)"],
    "IP68/IP69K Ingress Protection — Submersion & High-Pressure Washdown Rated": ["حماية الدخول IP68/IP69K — مصنفة للغمر والغسل عالي الضغط", "Protección IP68/IP69K — apta para inmersión y lavado a alta presión", "Степень защиты IP68/IP69K — для погружения и мойки под высоким давлением"],
    "Middle East Oil Field Explosion-Proof Equipment — Aramco/ADNOC Compliant": ["معدات مقاومة للانفجار لحقول النفط في الشرق الأوسط — متوافقة مع Aramco/ADNOC", "Equipos antideflagrantes para campos petrolíferos de Oriente Medio — conformes con Aramco/ADNOC", "Взрывозащищённое оборудование для нефтяных месторождений Ближнего Востока — соответствие Aramco/ADNOC"],
    "LNG Plant Hazardous Area Cable Glands — Cryogenic Rated": ["مداخل كبل للمناطق الخطرة في مصانع LNG — مصنفة للخدمة المبردة", "Prensaestopas para áreas peligrosas de plantas LNG — aptos para servicio criogénico", "Кабельные вводы опасных зон LNG — рассчитаны на криогенные условия"],
    "Chemical Plant ATEX Camera Housing — HCl & Cl₂ Resistant 316L": ["غلاف كاميرا ATEX للمصانع الكيميائية — 316L مقاوم لـ HCl وCl₂", "Carcasa ATEX para planta química — 316L resistente a HCl y Cl₂", "Корпус камеры ATEX для химического завода — 316L, стойкий к HCl и Cl₂"],
    "Africa Zone 1 Surveillance Equipment — SONCAP Certified, Lagos Stock": ["معدات مراقبة Zone 1 في أفريقيا — معتمدة SONCAP ومخزون لاغوس", "Equipos de vigilancia Zone 1 en África — certificados SONCAP y stock en Lagos", "Оборудование наблюдения Zone 1 в Африке — сертификация SONCAP, склад в Лагосе"],
    "Explosion-Proof Camera Housings — ATEX/IECEx Zone 1/2 PTZ Enclosures": ["أغلفة كاميرات مقاومة للانفجار — أغلفة PTZ ATEX/IECEx للمناطق Zone 1/2", "Carcasas de cámara antideflagrantes — carcasas PTZ ATEX/IECEx para Zone 1/2", "Взрывозащищённые корпуса камер — корпуса PTZ ATEX/IECEx для Zone 1/2"],
    "Explosion-Proof LED Lights — ATEX 100W/50W Floodlights & Luminaires": ["مصابيح LED مقاومة للانفجار — كشافات ومصابيح ATEX بقدرة 100W/50W", "Luces LED antideflagrantes — proyectores y luminarias ATEX de 100W/50W", "Взрывозащищённые LED-светильники — прожекторы и светильники ATEX 100W/50W"],
    "Hazardous Area Junction Boxes — Ex e 316L/304 Terminal Enclosures": ["صناديق توصيل للمناطق الخطرة — صناديق أطراف Ex e من 316L/304", "Cajas de conexiones para áreas peligrosas — cajas terminales Ex e de 316L/304", "Коробки опасных зон — клеммные корпуса Ex e из 316L/304"],
    "Ex d/Ex e Cable Glands — M16-M40 Dual-Certified Stainless Steel": ["مداخل كبل Ex d/Ex e — فولاذ مقاوم للصدأ معتمد مزدوجاً بمقاسات M16-M40", "Prensaestopas Ex d/Ex e — acero inoxidable con doble certificación, tamaños M16-M40", "Кабельные вводы Ex d/Ex e — нержавеющая сталь с двойной сертификацией, M16-M40"],
    "Marine-Grade Enclosures — C5-M Salt Spray Rated Camera Housings": ["أغلفة بحرية — أغلفة كاميرات مصنفة لرذاذ الملح C5-M", "Carcasas marinas — carcasas de cámara resistentes a niebla salina C5-M", "Морские корпуса — корпуса камер с рейтингом соляного тумана C5-M"],
    "Oil & Gas Refinery — Zone 1 ATEX Certified Surveillance": ["مصافي النفط والغاز — مراقبة Zone 1 معتمدة ATEX", "Refinerías de petróleo y gas — vigilancia Zone 1 certificada ATEX", "Нефтяные и газовые НПЗ — наблюдение Zone 1 с сертификацией ATEX"],
    "Marine & Offshore — C5-M Corrosion Rated Camera Enclosures": ["البحري وoffshore — أغلفة كاميرات مقاومة للتآكل بتصنيف C5-M", "Marino y offshore — carcasas de cámara con resistencia a la corrosión C5-M", "Морские и офшорные объекты — корпуса камер с коррозионной стойкостью C5-M"],
    "ATEX Zone 1 vs Zone 2 Camera Housing Guide": ["دليل أغلفة الكاميرات ATEX للمنطقة 1 مقابل المنطقة 2", "Guía de carcasas ATEX: Zone 1 frente a Zone 2", "Руководство по корпусам ATEX: зона 1 и зона 2"],
    "Explosion-Proof LED Lights — ATEX Certified for Zone 1/2 Illumination": ["مصابيح LED مقاومة للانفجار — معتمدة ATEX لإضاءة Zone 1/2", "Luces LED antideflagrantes — certificadas ATEX para iluminación Zone 1/2", "Взрывозащищённые LED-светильники — ATEX для освещения Zone 1/2"],
    "Hazardous Area Junction Boxes — Ex e 316L/304 Signal & Power Distribution": ["صناديق توصيل للمناطق الخطرة — توزيع الإشارات والطاقة Ex e من 316L/304", "Cajas de conexiones para áreas peligrosas — distribución de señales y energía Ex e en 316L/304", "Коробки опасных зон — распределение сигналов и питания Ex e, 316L/304"],
    "Ex d/Ex e Cable Glands — 316L Stainless Steel M16-M40 Sizes": ["مداخل كبل Ex d/Ex e — فولاذ 316L بمقاسات M16-M40", "Prensaestopas Ex d/Ex e — acero inoxidable 316L, tamaños M16-M40", "Кабельные вводы Ex d/Ex e — нержавеющая сталь 316L, размеры M16-M40"],
    "Oil & Gas Refinery — Complete Zone 1 Surveillance Solution": ["مصافي النفط والغاز — حل مراقبة كامل للمنطقة 1", "Refinerías de petróleo y gas — solución completa de vigilancia Zone 1", "Нефтяные и газовые НПЗ — полное решение наблюдения Zone 1"],
    "ATEX 2014/34/EU — EU Explosion-Proof Equipment Directive": ["ATEX 2014/34/EU — توجيه الاتحاد الأوروبي للمعدات المقاومة للانفجار", "ATEX 2014/34/UE — directiva europea de equipos antideflagrantes", "ATEX 2014/34/EU — директива ЕС для взрывозащищённого оборудования"],
    "IECEx Certificate — International Explosion-Proof Certification": ["شهادة IECEx — اعتماد دولي للمعدات المقاومة للانفجار", "Certificado IECEx — certificación internacional antideflagrante", "Сертификат IECEx — международная сертификация взрывозащиты"],
    "UL 1203 Listing — North American Hazardous Location Standard": ["إدراج UL 1203 — معيار أمريكا الشمالية للمواقع الخطرة", "Listado UL 1203 — norma norteamericana para ubicaciones peligrosas", "Внесение в UL 1203 — североамериканский стандарт опасных зон"],
    "Request Full Certification Package — Submit Your Project Specs": ["طلب حزمة الاعتماد الكاملة — أرسلوا مواصفات المشروع", "Solicitar el paquete completo de certificación — enviar especificaciones", "Запросить полный пакет сертификации — передать спецификации проекта"],
    "MarinePro SS304 — C5-M Marine-Grade Enclosure for Offshore": ["MarinePro SS304 — غلاف بحري C5-M للمنشآت offshore", "MarinePro SS304 — carcasa marina C5-M para instalaciones offshore", "MarinePro SS304 — морской корпус C5-M для офшорных объектов"],
    "EXCG-SS304 M20 — Prensaestopas antideflagrante para Entrada de cable de transmisores de campo": ["EXCG-SS304 M20 — مُدخل كبل مقاوم للانفجار لمداخل كبل أجهزة الإرسال الميدانية", "EXCG-SS304 M20 — prensaestopas antideflagrante para entrada de cable de transmisores de campo", "EXCG-SS304 M20 — взрывозащищённый кабельный ввод для кабеля полевого передатчика"],
    "EXPTZ Pan-Tilt HD — Thermal/Visible Dual-Sensor for Border Security": ["EXPTZ Pan-Tilt HD — مستشعر مزدوج حراري/مرئي لأمن الحدود", "EXPTZ Pan-Tilt HD — doble sensor térmico/visible para seguridad fronteriza", "EXPTZ Pan-Tilt HD — двойной тепловизионный/видимый сенсор для охраны границ"],
    "EXLight LED-100W — ATEX Floodlight for Chemical Plant Illumination": ["EXLight LED-100W — كشاف ATEX لإضاءة المصنع الكيميائي", "EXLight LED-100W — proyector ATEX para iluminación de plantas químicas", "EXLight LED-100W — прожектор ATEX для освещения химического завода"],
    "EXPTZ-316L Pro — ATEX/IECEx/UL Triple-Certified PTZ Camera Housing": ["EXPTZ-316L Pro — غلاف كاميرا PTZ معتمد ثلاثياً وفق ATEX/IECEx/UL", "EXPTZ-316L Pro — carcasa PTZ con triple certificación ATEX/IECEx/UL", "EXPTZ-316L Pro — корпус PTZ-камеры с тройной сертификацией ATEX/IECEx/UL"],
    "EXCG-316L M25 — Dual-Certified Ex d/Ex e Cable Gland": ["EXCG-316L M25 — مُدخل كبل Ex d/Ex e معتمد مزدوجاً", "EXCG-316L M25 — prensaestopas Ex d/Ex e con doble certificación", "EXCG-316L M25 — кабельный ввод Ex d/Ex e с двойной сертификацией"],
    "EXPTZ-316L Pro — ATEX Zone 1 Camera Housing for Oil & Gas": ["EXPTZ-316L Pro — غلاف كاميرا ATEX للمنطقة 1 في النفط والغاز", "EXPTZ-316L Pro — carcasa ATEX Zone 1 para petróleo y gas", "EXPTZ-316L Pro — корпус камеры ATEX Zone 1 для нефтегазовой отрасли"],
    "EXCG-SS304 M20 — Prensaestopas antideflagrante for Entrada de cable de transmisores de campo": ["EXCG-SS304 M20 — مُدخل كبل مقاوم للانفجار لمداخل كبل أجهزة الإرسال الميدانية", "EXCG-SS304 M20 — prensaestopas antideflagrante para entradas de transmisores de campo", "EXCG-SS304 M20 — взрывозащищённый кабельный ввод для кабеля полевого передатчика"],
  };
  if (extra[text]) return extra[text][locale === "ar" ? 0 : locale === "es" ? 1 : 2];
  if (translations[locale]?.[text]) return translations[locale][text];
  // Dynamic product/solution links arrive here after their locale override has
  // already supplied the complete sentence. Only accept unmistakable target
  // language text; never silently transform an English source string.
  if (locale === "ar" && /[\u0600-\u06ff]/.test(text)) return text;
  if (locale === "ru" && /[А-Яа-яЁё]/.test(text)) return text;
  if (locale === "es" && /[áéíóúüñ¿¡]/i.test(text)) return text;
  if (locale === "es" && !/\b(?:the|and|with|from|for|camera|housing|enclosure|cable|gland|junction|box|explosion-proof|marine-grade|hazardous|area|certified|complete|product|catalog|request|submit|technical|guide)\b/i.test(text)) return text;
  if (locale === "en") return text;
  throw new Error(`Missing complete ${locale} translation for SEO link: ${text}`);
}

export function SEOInternalLinks({ title, links, className = "", locale }: SEOInternalLinksProps) {
  const currentLocale = locale ?? useLocale();
  if (links.length === 0) return null;

  return (
    <section className={className}>
      <h2 className="font-mono text-xs font-bold tracking-wider text-zinc-400 mb-3">
        {title}
      </h2>
      <div className="grid gap-1.5">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.01] px-3 py-2 transition-all hover:border-amber-500/15 hover:bg-amber-500/[0.02]"
          >
            <span className="font-mono text-[10px] text-zinc-500 transition-colors group-hover:text-zinc-300">
              {localizedLinkText(link.text, link.href, currentLocale)}
            </span>
            <ArrowRight className="h-3 w-3 text-zinc-700 opacity-0 transition-all group-hover:opacity-100 group-hover:text-amber-500" />
          </Link>
        ))}
      </div>
    </section>
  );
}
