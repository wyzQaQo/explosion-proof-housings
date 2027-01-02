import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";
import { InlineProductLink } from "@/components/inline-product-link";
import { inlineLink, siblingTargets } from "@/lib/inline-links";
import { getLocalizedData } from "@/lib/localized-data";

const content: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    description: string;
    h1: string;
    intro: string;
    zone1: string;
    zone2: string;
    selectionHeading: string;
    selection: string;
    certHeading: string;
    certification: string;
    priceHeading: string;
    price: string;
    cta: string;
  }
> = {
  en: {
    eyebrow: "Technical Guide",
    title: "ATEX Zone 1 vs Zone 2 Camera Housing Guide",
    description: "Practical guide to selecting Ex d IIC T6 explosion-proof and dual-spectrum thermal camera housings for ATEX Zone 1 and Zone 2 sites.",
    h1: "ATEX Zone 1 vs Zone 2 Camera Housing",
    intro: "Zone classification describes how likely an explosive gas atmosphere is to be present. It is a site classification, not a substitute for checking equipment marking, certificate scope, gas group (including IIC for hydrogen), temperature class, and ambient range.",
    zone1: "Zone 1 is an area where an explosive gas atmosphere is likely to occur occasionally during normal operation. The documented EXPTZ and EXH2 housings use flameproof Ex d IIC T6 protection suitable for Zone 1 and Zone 2.",
    zone2: "Zone 2 is an area where an explosive gas atmosphere is not likely during normal operation, but could persist briefly under abnormal conditions. Selection still depends on the full hazardous-area specification.",
    selectionHeading: "How to select the housing",
    selection: "Confirm camera payload dimensions, installation zone, gas group (IIB vs IIC for hydrogen electrolyzers), thermal LWIR germanium vs borosilicate window needs, temperature class, ambient range, IP68/IP69K sealing, and cable entries.",
    certHeading: "Certification check",
    certification: "ATEX 2014/34/EU covers Group II Category 2G (Zone 1) and 2D (Zone 21) with Ex d flameproof and Ex tb dust protection. IECEx provides international conformity across 35+ countries. Always request the model-specific certificate before approval.",
    priceHeading: "Price and quotation",
    price: "Quotation depends on housing series, 316L vs 304 vs titanium material, single or dual-spectrum thermal optics, cable glands, mounting brackets, and required documentation. Contact sales@100excam.com or WhatsApp +1 (786) 408-2951.",
    cta: "Request a project-specific quotation",
  },
  de: {
    eyebrow: "Technischer Leitfaden",
    title: "ATEX Zone 1 vs. Zone 2: Kameragehäuse-Auswahlleitfaden",
    description: "Praxisleitfaden zur Auswahl druckfester Ex-d-IIC-T6- und Dual-Spektrum-Wärmebild-Kameragehäuse für ATEX Zone 1 und Zone 2.",
    h1: "ATEX-Kameragehäuse: Zone 1 im Vergleich zu Zone 2",
    intro: "Die Zoneneinteilung beschreibt die Wahrscheinlichkeit einer explosionsfähigen Atmosphäre. Sie ersetzt nicht die Prüfung von Ex-Kennzeichnung, Zertifikatsumfang, Gasgruppe (einschließlich IIC für Wasserstoff), Temperaturklasse und Umgebungstemperatur.",
    zone1: "In Zone 1 ist im Normalbetrieb gelegentlich mit einer explosionsfähigen Gasatmosphäre zu rechnen. Unsere Serien EXPTZ und EXH2 nutzen druckfeste Kapselung Ex d IIC T6 Gb für Zone 1 und Zone 2.",
    zone2: "In Zone 2 tritt eine explosionsfähige Atmosphäre im Normalbetrieb nicht oder nur kurzzeitig auf. Auch hier bestimmt die vollständige Ex-Zonendokumentation die zulässige Geräteauswahl.",
    selectionHeading: "Auswahlkriterien für Ihr Kameragehäuse",
    selection: "Prüfen Sie Kameramaße, Ex-Zone, Gasgruppe (IIB vs. IIC bei Wasserstoff-Elektrolyseuren), Germanium-LWIR- vs. Borosilikatfenster, Temperaturklasse T6, Umgebungstemperatur, IP68/IP69K und Kabeleinführungen.",
    certHeading: "Zertifizierungsprüfung",
    certification: "ATEX 2014/34/EU deckt Gerätegruppe II, Kategorie 2G (Zone 1) und 2D (Zone 21) mit Zündschutzart Ex d und Ex tb ab. IECEx gilt international in über 35 Staaten. Bitte fordern Sie vor Freigabe das modellspezifische Zertifikat an.",
    priceHeading: "Angebot & Projektkalkulation",
    price: "Die Preisgestaltung richtet sich nach Gehäuseserie, Werkstoff (316L, 304 oder Titan), Einzel- oder Dual-Spektrum-Optik, Kabeleinführungen und Prüfdokumentation. Schreiben Sie an sales@100excam.com oder per WhatsApp an +1 (786) 408-2951.",
    cta: "Projektspezifisches Angebot anfordern",
  },
  ar: {
    eyebrow: "دليل فني",
    title: "دليل غلاف الكاميرا ATEX للمنطقة 1 والمنطقة 2",
    description: "دليل عملي لاختيار أغلفة الكاميرات المقاومة للانفجار والحرارية مزدوجة الطيف Ex d IIC T6 لمنطقتي ATEX Zone 1 وZone 2.",
    h1: "غلاف كاميرا ATEX: المنطقة 1 مقابل المنطقة 2",
    intro: "يوضح تصنيف المنطقة مدى احتمال وجود جو غازي قابل للانفجار، ولا يغني عن مراجعة وسم المعدة ونطاق الشهادة ومجموعة الغاز (بما فيها IIC للهيدروجين) وفئة الحرارة ونطاق التشغيل.",
    zone1: "المنطقة 1 يُحتمل فيها ظهور جو غازي قابل للانفجار أحياناً أثناء التشغيل العادي. تعتمد سلسلتي EXPTZ وEXH2 حماية Ex d IIC T6 المناسبة للمنطقتين 1 و2.",
    zone2: "المنطقة 2 لا يُتوقع فيها ظهور الجو القابل للانفجار أثناء التشغيل العادي إلا لفترة قصيرة عند حدوث خلل، ويظل الاختيار مرتبطاً بمواصفة الموقع الكاملة.",
    selectionHeading: "كيفية اختيار الغلاف المناسب",
    selection: "تحقق من أبعاد الكاميرا والمنطقة ومجموعة الغاز (IIC لمحللات الهيدروجين) والحاجة إلى نافذة جرمانيوم حرارية LWIR أو بوروسيليكات، ونطاق الحرارة، وحماية IP68/IP69K ومداخل الكبل.",
    certHeading: "مراجعة الشهادة",
    certification: "تغطي ATEX 2014/34/EU معدات المجموعة II والفئة 2G للمنطقة 1 و2D للمنطقة 21 بحماية Ex d وEx tb، بينما توفر IECEx قبولاً في أكثر من 35 دولة. اطلب الشهادة الخاصة بالطراز قبل الاعتماد.",
    priceHeading: "السعر وطلب العرض",
    price: "يعتمد العرض على طراز الغلاف والمادة (316L أو 304 أو تيتانيوم) والنافذة البصرية أو الحرارية ومداخل الكبل والوثائق المطلوبة. تواصلوا عبر sales@100excam.com أو واتساب +1 (786) 408-2951.",
    cta: "اطلب عرضاً خاصاً بالمشروع",
  },
  es: {
    eyebrow: "Guía técnica",
    title: "Guía de carcasas ATEX: Zona 1 frente a Zona 2",
    description: "Guía práctica para elegir carcasas antideflagrantes y térmicas doble espectro Ex d IIC T6 para instalaciones ATEX Zona 1 y Zona 2.",
    h1: "Carcasa de cámara ATEX: Zona 1 frente a Zona 2",
    intro: "La clasificación de zona indica la probabilidad de atmósfera explosiva, pero no sustituye verificar el marcado, el alcance del certificado, el grupo de gas (incluido IIC para hidrógeno), la clase de temperatura y el rango ambiental.",
    zone1: "La Zona 1 presenta probabilidad ocasional de atmósfera explosiva en operación normal. Las series EXPTZ y EXH2 ofrecen envolvente antideflagrante Ex d IIC T6 Gb para Zona 1 y Zona 2.",
    zone2: "La Zona 2 solo presenta atmósfera explosiva de forma breve en condiciones anormales; la selección sigue dependiendo de la especificación completa del emplazamiento.",
    selectionHeading: "Cómo seleccionar la carcasa",
    selection: "Confirme dimensiones de cámara, zona, grupo de gas (IIB frente a IIC en electrolizadores de hidrógeno), ventana de germanio LWIR o borosilicato, rango ambiental, sellado IP68/IP69K y entradas de cable.",
    certHeading: "Comprobación de certificación",
    certification: "ATEX 2014/34/UE cubre Grupo II categoría 2G (Zona 1) y 2D (Zona 21) con protección Ex d y Ex tb; IECEx ofrece conformidad en más de 35 países. Solicite siempre el certificado del modelo exacto.",
    priceHeading: "Precio y cotización",
    price: "La cotización depende de la serie, material (316L, 304 o titanio), óptica simple o doble espectro térmico, prensaestopas y documentación. Escriba a sales@100excam.com o WhatsApp +1 (786) 408-2951.",
    cta: "Solicitar una cotización para el proyecto",
  },
  ru: {
    eyebrow: "Техническое руководство",
    title: "Корпуса ATEX Zone 1 и Zone 2 — выбор",
    description: "Практическое руководство по выбору взрывозащищённых и тепловизионных корпусов Ex d IIC T6 для установок ATEX Zone 1 и Zone 2.",
    h1: "Корпус камеры ATEX: зона 1 и зона 2",
    intro: "Классификация зоны отражает вероятность взрывоопасной атмосферы и не заменяет проверку маркировки, области сертификата, газовой группы (включая IIC для водорода), температурного класса и диапазона температур.",
    zone1: "Зона 1 — область вероятного периодического присутствия взрывоопасного газа при нормальной работе. Серии EXPTZ и EXH2 имеют защиту Ex d IIC T6 Gb для зон 1 и 2.",
    zone2: "Зона 2 — область маловероятного кратковременного появления взрывоопасной атмосферы при неисправности; выбор определяется полной спецификацией объекта.",
    selectionHeading: "Как выбрать корпус",
    selection: "Уточните габариты камеры, зону, газовую группу (IIC для водородных электролизёров), необходимость германиевого LWIR-окна, температурный диапазон, IP68/IP69K и кабельные вводы.",
    certHeading: "Проверка сертификата",
    certification: "ATEX 2014/34/EU охватывает группу II, категории 2G (зона 1) и 2D (зона 21) с защитой Ex d и Ex tb; IECEx признаётся более чем в 35 странах. Запросите сертификат выбранной модели до согласования.",
    priceHeading: "Цена и расчёт",
    price: "Стоимость зависит от серии корпуса, стали 316L/304 или титана, одинарной или двухспектральной оптики и пакета документов. Пишите на sales@100excam.com или WhatsApp +1 (786) 408-2951.",
    cta: "Запросить расчёт для проекта",
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = content[locale as Locale] ?? content.en;
  return pageMetadata({
    locale,
    path: "/guides/atex-zone-1-vs-zone-2",
    title: copy.title,
    description: copy.description,
  });
}

export default async function AtexGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = content[locale as Locale] ?? content.en;
  // First-two-paragraph product links: real (priced) Zone 1/Zone 2 housings only.
  const localizedProducts = getLocalizedData(locale).products;
  const guideTargets = siblingTargets(localizedProducts, null, locale, 2);
  const introLink = guideTargets[0] ? inlineLink(locale, guideTargets[0]) : null;
  const zoneLink = guideTargets[1] ? inlineLink(locale, guideTargets[1]) : null;

  return (
    <article className="min-h-screen bg-zinc-950 px-6 pb-24 pt-32 text-zinc-300">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-500">
          {copy.eyebrow}
        </p>
        <h1 className="mt-4 font-sans text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          {copy.h1}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400">
          {copy.intro}
          {introLink ? (
            <>
              {" "}
              <InlineProductLink href={introLink.href} anchor={introLink.anchor} />
            </>
          ) : null}
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h2 className="font-sans text-2xl font-bold text-zinc-100">Zone 1</h2>
            <p className="mt-4 leading-7 text-zinc-400">
              {copy.zone1}
              {zoneLink ? (
                <>
                  {" "}
                  <InlineProductLink href={zoneLink.href} anchor={zoneLink.anchor} />
                </>
              ) : null}
            </p>
          </section>
          <section className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h2 className="font-sans text-2xl font-bold text-zinc-100">Zone 2</h2>
            <p className="mt-4 leading-7 text-zinc-400">{copy.zone2}</p>
          </section>
        </div>
        <section className="cv-auto mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">{copy.selectionHeading}</h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.selection}</p>
        </section>
        <section className="cv-auto mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">{copy.certHeading}</h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.certification}</p>
        </section>
        <section className="cv-auto mt-8 rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">{copy.priceHeading}</h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.price}</p>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded border border-amber-500/40 px-4 py-3 font-mono text-xs font-semibold text-amber-500 hover:bg-amber-500/10"
          >
            {copy.cta}
          </Link>
        </section>
      </div>
    </article>
  );
}
