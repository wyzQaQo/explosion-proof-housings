import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-metadata";

type Locale = "en" | "ar" | "es" | "ru";
const content: Record<
  Locale,
  {
    title: string;
    description: string;
    h1: string;
    intro: string;
    housing: string;
    mounting: string;
    entries: string;
    sealing: string;
    fit: string;
    certification: string;
    price: string;
    cta: string;
  }
> = {
  en: {
    title: "Explosion-Proof Camera Housing for Axis PTZ (316L)",
    description:
      "How to fit an Axis PTZ camera in an explosion-proof housing: 316L stainless construction, mounting, cable entries and IP68/IP69K sealing for Zone 1/2 installations.",
    h1: "Explosion-Proof Housing for Axis PTZ",
    intro:
      "An Axis PTZ network camera can be installed in a classified hazardous area without using the manufacturer's own explosion-protected version. This page covers how a 316L stainless steel explosion-proof housing fits an Axis PTZ camera, and what to verify for a Zone 1 or Zone 2 installation.",
    housing:
      "The housing is the certified barrier. A 316L stainless steel body with an Ex d IIC T6 Gb / Ex tb IIIC T80°C Db marking, IP68/IP69K sealing and a -40°C to +60°C range carries Axis PTZ payloads such as the Q60 Series and the Q8750 Series, alongside Bosch MIC IP, Hanwha PNM-9085, Hikvision DS-2DF and Dahua SD6C.",
    mounting:
      "Mounting must carry the housing plus the camera and the pan-tilt torque. A 316L wall or pole bracket with the correct load rating keeps the camera stable under wind and vibration; confirm the bracket capacity against the housing weight (for example, 28 kg net for EXPTZ-316L Pro) plus the camera payload before approving.",
    entries:
      "Cable entry must be sized to the camera's connection requirements and the hazardous-area class. Use an Ex d or Ex e certified gland (for example EXCG-316L M25) rated for the cable type and diameter, and verify the entry position allows the camera's connector to reach the gland without strain. Any unused entry must be sealed with a certified blanking plug.",
    sealing:
      "Ingress protection determines whether the housing survives the environment, not just the atmosphere. IP68 seals against continuous submersion; IP69K adds high-pressure, high-temperature washdown for offshore and chemical plants. Confirm the sealing matches the washdown practice on site before relying on a lower rating.",
    fit:
      "Before ordering, confirm the camera's physical fit: overall body length, diameter, window position and the distance from the camera connector to the housing wall. A housing built for a full-size PTZ may not carry a compact model without a custom bracket, so provide the camera model and dimensions with the inquiry.",
    certification:
      "Verify the certificate scope covers the assembled system — housing, camera, gland and blanking plug — and the exact zone and gas group, not only the housing. The certificate and the marking on the plate must match the ordered model, and the camera's own certification (for example ATEX/IECEx or NRTL) must not be omitted from the assembly dossier.",
    price:
      "There is no universal price for an Axis-compatible explosion-proof housing. The quotation depends on the housing model, 316L material, camera payload, glands, bracket, certificate scope, quantity and documentation. Send the Axis camera model and the site classification for a project-specific quotation.",
    cta: "Request a project-specific quotation",
  },
  ar: {
    title: "غلاف كاميرا مقاوم للانفجار لكاميرا Axis PTZ (316L)",
    description:
      "كيفية تركيب كاميرا Axis PTZ في غلاف مقاوم للانفجار: بناء الفولاذ 316L والتثبيت ومداخل الكبل وعزل IP68/IP69K لتركيبات Zone 1/2.",
    h1: "غلاف مقاوم للانفجار لكاميرا Axis PTZ",
    intro:
      "يمكن تركيب كاميرا شبكة Axis PTZ في منطقة خطرة مصنفة دون استخدام النسخة المقاومة للانفجار من الشركة المصنعة نفسها. تغطي هذه الصفحة كيفية ملاءمة غلاف مقاوم للانفجار من الفولاذ المقاوم للصدأ 316L لكاميرا Axis PTZ، وما يجب التحقق منه لتركيب في Zone 1 أو Zone 2.",
    housing:
      "الغلاف هو الحاجز المعتمد. يحمل جسم من الفولاذ المقاوم للصدأ 316L بعلامة Ex d IIC T6 Gb / Ex tb IIIC T80°C Db وعزل IP68/IP69K ونطاق -40 إلى +60 درجة مئوية حمولات Axis PTZ مثل سلسلة Q60 وسلسلة Q8750، إلى جانب Bosch MIC IP وHanwha PNM-9085 وHikvision DS-2DF وDahua SD6C.",
    mounting:
      "يجب أن يتحمل التثبيت الغلاف والكاميرا وعزم البان/الإمالة. يبقي قوس تثبيت 316L جداري أو عمودي بقدرة تحميل صحيحة الكاميرا ثابتة في الرياح والاهتزاز؛ تأكد من سعة القوس مقابل وزن الغلاف (مثلاً 28 كغ صافٍ لـ EXPTZ-316L Pro) بالإضافة إلى حمولة الكاميرا قبل الاعتماد.",
    entries:
      "يجب أن يلائم مدخل الكبل متطلبات اتصال الكاميرا وفئة المنطقة الخطرة. استخدم مدخلاً معتمداً Ex d أو Ex e (مثل EXCG-316L M25) مخصصاً لنوع الكبل وقطره، وتأكد من أن موضع المدخل يتيح وصول موصل الكاميرا إلى المدخل دون شد. يجب سد أي مدخل غير مستخدم بسدادة معتمدة.",
    sealing:
      "تحدد درجة الحماية ما إذا كان الغلاف يتحمل البيئة لا الجو فقط. يعزل IP68 ضد الغمر المستمر؛ ويضيف IP69K الغسل بضغط عالٍ ودرجة حرارة عالية للمنشآت البحرية والكيميائية. تأكد من أن العزل يطابق ممارسة الغسل في الموقع قبل الاعتماد على تصنيف أدنى.",
    fit:
      "قبل الطلب، تأكد من الملاءمة الفيزيائية للكاميرا: الطول الكلي للجسم والقطر وموضع النافذة والمسافة من موصل الكاميرا إلى جدار الغلاف. قد لا يحمل غلاف مصمم لكاميرا PTZ كاملة طرازاً مضغوطاً دون قوس مخصص، لذا قدّم طراز الكاميرا وأبعادها مع الاستفسار.",
    certification:
      "تحقق من أن نطاق الشهادة يغطي النظام المجمّع — الغلاف والكاميرا والمدخل والسدادة — والمنطقة ومجموعة الغاز بدقة، لا الغلاف فقط. يجب أن تتطابق الشهادة والعلامة على اللوحة مع الطراز المطلوب، ولا يجوز إغفال شهادة الكاميرا نفسها (مثل ATEX/IECEx أو NRTL) من ملف التجميع.",
    price:
      "لا يوجد سعر عام لغلاف مقاوم للانفجار متوافق مع Axis. يعتمد العرض على طراز الغلاف ومادة 316L وحمولة الكاميرا والمداخل والقوس ونطاق الشهادة والكمية والمستندات. أرسل طراز كاميرا Axis وتصنيف الموقع للحصول على عرض خاص بالمشروع.",
    cta: "اطلب عرضاً خاصاً بالمشروع",
  },
  es: {
    title: "Carcasa de cámara a prueba de explosión para Axis PTZ (316L)",
    description:
      "Cómo instalar una cámara Axis PTZ en una carcasa a prueba de explosión: acero inoxidable 316L, montaje, prensaestopas y sellado IP68/IP69K para instalaciones Zone 1/2.",
    h1: "Carcasa a prueba de explosión para Axis PTZ",
    intro:
      "Una cámara de red Axis PTZ puede instalarse en un área peligrosa clasificada sin usar la versión protegida contra explosiones del propio fabricante. Esta página cubre cómo una carcasa de acero inoxidable 316L a prueba de explosión aloja una cámara Axis PTZ y qué verificar para una instalación Zone 1 o Zone 2.",
    housing:
      "La carcasa es la barrera certificada. Un cuerpo de acero inoxidable 316L con marcado Ex d IIC T6 Gb / Ex tb IIIC T80°C Db, sellado IP68/IP69K y rango de -40°C a +60°C admite cargas PTZ de Axis como las series Q60 y Q8750, junto a Bosch MIC IP, Hanwha PNM-9085, Hikvision DS-2DF y Dahua SD6C.",
    mounting:
      "El montaje debe soportar la carcasa, la cámara y el par de paneo/inclinación. Un soporte de pared o poste de 316L con la capacidad de carga correcta mantiene la cámara estable ante viento y vibración; confirme la capacidad del soporte frente al peso de la carcasa (por ejemplo, 28 kg netos para EXPTZ-316L Pro) más la carga útil antes de aprobar.",
    entries:
      "La entrada de cable debe ajustarse a los requisitos de conexión de la cámara y a la clase del área peligrosa. Use un prensaestopas certificado Ex d o Ex e (por ejemplo EXCG-316L M25) apto para el tipo y diámetro del cable, y verifique que la posición de la entrada permite que el conector llegue al prensaestopas sin tensión. Toda entrada sin uso debe sellarse con un tapón certificado.",
    sealing:
      "La protección de ingreso determina si la carcasa sobrevive al entorno, no solo a la atmósfera. IP68 sella contra inmersión continua; IP69K añade lavado a alta presión y temperatura para plantas marinas y químicas. Confirme que el sellado coincide con la práctica de lavado del emplazamiento antes de aceptar una clasificación inferior.",
    fit:
      "Antes de pedir, confirme el ajuste físico de la cámara: longitud total del cuerpo, diámetro, posición de la ventana y distancia del conector a la pared de la carcasa. Una carcasa hecha para un PTZ de tamaño completo puede no admitir un modelo compacto sin soporte personalizado, así que indique modelo y dimensiones con la consulta.",
    certification:
      "Verifique que el alcance del certificado cubre el sistema ensamblado — carcasa, cámara, prensaestopas y tapón — y la zona y grupo de gas exactos, no solo la carcasa. El certificado y el marcado de la placa deben coincidir con el modelo pedido, y la certificación de la propia cámara (por ejemplo ATEX/IECEx o NRTL) no debe omitirse del expediente del conjunto.",
    price:
      "No existe un precio universal para una carcasa compatible con Axis. La cotización depende del modelo de carcasa, el material 316L, la carga útil, los prensaestopas, el soporte, el alcance de certificación, la cantidad y la documentación. Envíe el modelo de cámara Axis y la clasificación del emplazamiento para una cotización específica del proyecto.",
    cta: "Solicitar una cotización para el proyecto",
  },
  ru: {
    title: "Взрывозащищённый корпус камеры для Axis PTZ (316L)",
    description:
      "Как установить камеру Axis PTZ во взрывозащищённый корпус: нержавеющая сталь 316L, монтаж, кабельные вводы и герметизация IP68/IP69K для установок в зонах 1 и 2.",
    h1: "Взрывозащищённый корпус для Axis PTZ",
    intro:
      "Сетевую PTZ-камеру Axis можно установить в классифицированной опасной зоне, не используя собственную взрывозащищённую версию производителя. На этой странице описано, как взрывозащищённый корпус из нержавеющей стали 316L размещает камеру Axis PTZ и что проверить для установки в зоне 1 или 2.",
    housing:
      "Корпус — это сертифицированный барьер. Корпус из нержавеющей стали 316L с маркировкой Ex d IIC T6 Gb / Ex tb IIIC T80°C Db, герметизацией IP68/IP69K и диапазоном -40°C…+60°C несёт PTZ-нагрузки Axis, такие как серии Q60 и Q8750, а также Bosch MIC IP, Hanwha PNM-9085, Hikvision DS-2DF и Dahua SD6C.",
    mounting:
      "Монтаж должен выдерживать корпус, камеру и момент поворота/наклона. Кронштейн 316L для стены или стойки с правильной грузоподъёмностью удерживает камеру устойчивой при ветре и вибрации; перед согласованием сверьте грузоподъёмность кронштейна с весом корпуса (например, 28 кг нетто для EXPTZ-316L Pro) плюс полезная нагрузка камеры.",
    entries:
      "Кабельный ввод должен соответствовать требованиям подключения камеры и классу опасной зоны. Используйте сертифицированный ввод Ex d или Ex e (например, EXCG-316L M25), рассчитанный на тип и диаметр кабеля, и проверьте, что положение ввода позволяет разъёму камеры дотянуться до ввода без натяжения. Любой неиспользуемый ввод должен быть закрыт сертифицированной заглушкой.",
    sealing:
      "Степень защиты определяет, выдержит ли корпус среду, а не только атмосферу. IP68 герметизирует от постоянного погружения; IP69K добавляет мойку под высоким давлением и температурой для морских и химических объектов. Сверьте герметизацию с практикой мойки на объекте, прежде чем полагаться на более низкий класс.",
    fit:
      "Перед заказом подтвердите физическую посадку камеры: общую длину корпуса, диаметр, положение окна и расстояние от разъёма камеры до стенки корпуса. Корпус, рассчитанный на полноразмерный PTZ, может не вместить компактную модель без индивидуального кронштейна, поэтому укажите модель и габариты камеры в запросе.",
    certification:
      "Проверьте, что область сертификата охватывает собранную систему — корпус, камеру, ввод и заглушку — и точную зону и газовую группу, а не только корпус. Сертификат и маркировка на табличке должны соответствовать заказанной модели, а сертификация самой камеры (например, ATEX/IECEx или NRTL) не должна отсутствовать в досье сборки.",
    price:
      "Универсальной цены на совместимый с Axis взрывозащищённый корпус нет. Стоимость предложения зависит от модели корпуса, материала 316L, полезной нагрузки камеры, вводов, кронштейна, области сертификации, количества и документации. Передайте модель камеры Axis и классификацию объекта для расчёта под проект.",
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
    path: "/guides/explosion-proof-housing-for-axis-ptz",
    title: copy.title,
    description: copy.description,
  });
}

export default async function AxisPtzGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = content[locale as Locale] ?? content.en;

  return (
    <article className="min-h-screen bg-zinc-950 px-6 pb-24 pt-32 text-zinc-300">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-500">
          {locale === "en"
            ? "Compatibility Guide"
            : locale === "ar"
              ? "دليل التوافق"
              : locale === "es"
                ? "Guía de compatibilidad"
                : "Руководство по совместимости"}
        </p>
        <h1 className="mt-4 font-sans text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          {copy.h1}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400">{copy.intro}</p>

        <section className="mt-12 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">
            {locale === "en"
              ? "The housing"
              : locale === "ar"
                ? "الغلاف"
                : locale === "es"
                  ? "La carcasa"
                  : "Корпус"}
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.housing}</p>
        </section>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h2 className="font-sans text-2xl font-bold text-zinc-100">
              {locale === "en"
                ? "Mounting"
                : locale === "ar"
                  ? "التثبيت"
                  : locale === "es"
                    ? "Montaje"
                    : "Монтаж"}
            </h2>
            <p className="mt-4 leading-7 text-zinc-400">{copy.mounting}</p>
          </section>
          <section className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h2 className="font-sans text-2xl font-bold text-zinc-100">
              {locale === "en"
                ? "Cable entries"
                : locale === "ar"
                  ? "مداخل الكبل"
                  : locale === "es"
                    ? "Prensaestopas"
                    : "Кабельные вводы"}
            </h2>
            <p className="mt-4 leading-7 text-zinc-400">{copy.entries}</p>
          </section>
        </div>

        <section className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">
            {locale === "en"
              ? "Sealing"
              : locale === "ar"
                ? "العزل"
                : locale === "es"
                  ? "Sellado"
                  : "Герметизация"}
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.sealing}</p>
        </section>

        <section className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">
            {locale === "en"
              ? "Physical fit"
              : locale === "ar"
                ? "الملاءمة الفيزيائية"
                : locale === "es"
                  ? "Ajuste físico"
                  : "Физическая посадка"}
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.fit}</p>
        </section>

        <section className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">
            {locale === "en"
              ? "Certification check"
              : locale === "ar"
                ? "مراجعة الشهادة"
                : locale === "es"
                  ? "Comprobación de certificación"
                  : "Проверка сертификата"}
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.certification}</p>
        </section>

        <section className="mt-8 rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">
            {locale === "en"
              ? "Price and quotation"
              : locale === "ar"
                ? "السعر وطلب العرض"
                : locale === "es"
                  ? "Precio y cotización"
                  : "Цена и запрос предложения"}
          </h2>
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
