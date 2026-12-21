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
    how: string;
    types: string;
    protection: string;
    ratings: string;
    selection: string;
    certification: string;
    price: string;
    cta: string;
  }
> = {
  en: {
    title: "How Explosion-Proof Cameras Work: Types, Ratings & Selection",
    description:
      "How explosion-proof camera housings work: Ex d flameproof protection, gas groups, T-classes, IP68/IP69K sealing and selection criteria for hazardous-area cameras.",
    h1: "How Explosion-Proof Cameras Work",
    intro:
      "An explosion-proof camera housing is not just a sealed box. It is a certified barrier that contains any internal ignition, keeps the camera running in a hazardous atmosphere, and is marked for the exact gas group, temperature class and zone it is approved for. This guide explains the protection principles, the ratings that matter, and how to match a housing to your camera and site.",
    how: "The most common protection for camera housings is Ex d (flameproof). The enclosure is built with a flameproof joint: any hot gas or spark from the camera inside must pass through a precisely machined path long and close enough to cool the gas below the ignition temperature before it reaches the outside atmosphere. Nothing on the camera side has to be intrinsically safe — the enclosure does the work. Ex tb covers the same idea for combustible dust atmospheres, using a dust-tight enclosure that prevents dust ingress and limits surface temperature.",
    types:
      "Choose the housing geometry from the camera you need to carry. A fixed housing takes a fixed camera and a small bore; a PTZ housing (such as EXPTZ-316L Pro) carries a motorized pan-tilt head; a pan-tilt unit (EXPTZ Pan-Tilt HD) integrates the drive and the enclosure in one body for large thermal/visible dual-sensor payloads. Confirm the payload weight, overall length and window position before you specify.",
    protection:
      "Read the full Ex marking, not just the word explosion-proof. The documented EXPTZ-316L Pro is marked Ex d IIC T6 Gb / Ex tb IIIC T80°C Db: Ex d flameproof protection for gas, Ex tb dust protection, gas group IIC (the most easily ignited gases such as hydrogen), T6 (maximum surface temperature 85°C), and equipment category 2G/2D for Zone 1 and Zone 21. Junction boxes and cable glands on the same site use Ex e increased safety, which relies on avoiding arcs and sparks rather than containing them.",
    ratings:
      "The two ratings integrators quote most often are the gas group and the temperature class, then the ingress protection. Gas group IIA/IIB/IIC describes how easily the atmosphere ignites; IIC is the most severe. The T-class (T1–T6) caps the maximum surface temperature: T6 means 85°C. IP68 means the housing is sealed against continuous submersion, and IP69K adds high-pressure, high-temperature washdown — important on offshore and chemical plants where the housing is hosed down.",
    selection:
      "Confirm five things before approval: (1) the camera payload and its dimensions, (2) the installation zone and gas or dust group, (3) the temperature class and ambient range, (4) ingress protection for the washdown and environment, and (5) cable entry type and position. The documented EXPTZ-316L Pro is listed Ex d IIC T6 Gb / Ex tb IIIC T80°C Db, IP68/IP69K, -40°C to +60°C, and carries Axis Q60, Bosch MIC IP, Hanwha PNM-9085, Hikvision DS-2DF and Dahua SD6C payloads.",
    certification:
      "ATEX 2014/34/EU covers equipment for the EU, IECEx is the international system accepted in more than 35 countries, and UL 1203 covers North American NEC/CEC hazardous locations. Do not confuse the two systems: North America uses Class/Division, while ATEX and IECEx use Zone. Always request the certificate and the marking for the exact model, and confirm the certificate scope covers your camera and cable gland, not only the housing.",
    price:
      "There is no universal price for an explosion-proof camera. A quotation depends on the housing, material, camera payload, cable glands, mounting bracket, certification scope, quantity and required documentation. Send the project details — zone, gas group, camera model, washdown requirement — for a project-specific quotation rather than relying on an unsupported estimate.",
    cta: "Request a project-specific quotation",
  },
  ar: {
    title: "كيف تعمل الكاميرات المقاومة للانفجار: الأنواع والتصنيفات والاختيار",
    description:
      "كيف تعمل أغلفة الكاميرات المقاومة للانفجار: حماية Ex d ضد اللهب ومجموعات الغاز وفئات الحرارة وعزل IP68/IP69K ومعايير الاختيار لكاميرات المناطق الخطرة.",
    h1: "كيف تعمل الكاميرات المقاومة للانفجار",
    intro:
      "غلاف الكاميرا المقاوم للانفجار ليس مجرد صندوق محكم. فهو حاجز معتمد يحتوي أي اشتعال داخلي، ويُبقي الكاميرا تعمل في جو خطير، ويُوسم بالضبط وفق مجموعة الغاز وفئة الحرارة والمنطقة المعتمدة لها. يشرح هذا الدليل مبادئ الحماية والتصنيفات المهمة وكيفية مواءمة الغلاف مع الكاميرا والموقع.",
    how: "أكثر وسائل الحماية شيوعاً لأغلفة الكاميرات هي Ex d (الحماية ضد اللهب). يُبنى الصندوق بمفصل مقاوم للهب: أي غاز ساخن أو شرارة من الكاميرا في الداخل يجب أن تمر عبر مسار مشغّل بدقة يكون طويلاً وضيقاً بما يكفي لتبريد الغاز دون درجة الاشتعال قبل وصوله إلى الجو الخارجي. لا يلزم أن تكون الكاميرا آمنة جوهرياً — فالصندوق يقوم بالعمل. وتغطي Ex tb الفكرة نفسها لأجواء الغبار القابل للاحتراق، باستخدام صندوق محكم ضد الغبار يمنع دخوله ويحد من درجة حرارة السطح.",
    types:
      "اختر شكل الغلاف حسب الكاميرا التي تحملها. يأخذ الغلاف الثابت كاميرا ثابتة وفتحة صغيرة؛ ويحمل غلاف PTZ (مثل EXPTZ-316L Pro) رأس بان/إمالة مؤتمتاً؛ وتدمج وحدة البان/إمالة (EXPTZ Pan-Tilt HD) المحرك والغلاف في جسم واحد لحمولات كبيرة بمستشعر مزدوج حراري/مرئي. تأكد من وزن الحمولة والطول الكلي وموضع النافذة قبل التحديد.",
    protection:
      "اقرأ وسم Ex الكامل، لا كلمة مقاومة للانفجار فقط. يُوسم EXPTZ-316L Pro الموثق بعلامة Ex d IIC T6 Gb / Ex tb IIIC T80°C Db: حماية Ex d ضد اللهب للغاز، وحماية Ex tb للغبار، ومجموعة غاز IIC (أكثر الغازات قابلية للاشتعال مثل الهيدروجين)، وT6 (أقصى درجة حرارة سطح 85 درجة مئوية)، وفئة معدات 2G/2D للمنطقة 1 والمنطقة 21. وتستخدم صناديق التوصيل ومداخل الكبل في الموقع نفسه حماية Ex e للسلامة المتزايدة، التي تعتمد على تجنب الأقواس والشرر بدلاً من احتوائها.",
    ratings:
      "التصنيفان الأكثر ذكراً لدى المجمّعين هما مجموعة الغاز وفئة الحرارة، ثم درجة الحماية. تصف مجموعة الغاز IIA/IIB/IIC مدى سهولة اشتعال الجو؛ وIIC هو الأشد. وتحد فئة الحرارة (T1–T6) من أقصى درجة حرارة سطح: T6 تعني 85 درجة مئوية. وIP68 تعني أن الغلاف محكم ضد الغمر المستمر، وIP69K تضيف الغسل بضغط عالٍ ودرجة حرارة عالية — وهو أمر مهم في المنشآت البحرية والكيميائية حيث يُغسل الغلاف بالخرطوم.",
    selection:
      "تأكد من خمسة أمور قبل الاعتماد: (1) حمولة الكاميرا وأبعادها، (2) منطقة التركيب ومجموعة الغاز أو الغبار، (3) فئة الحرارة والنطاق المحيط، (4) درجة الحماية للغسل والبيئة، و(5) نوع مدخل الكبل وموضعه. يُدرج EXPTZ-316L Pro الموثق بعلامة Ex d IIC T6 Gb / Ex tb IIIC T80°C Db وIP68/IP69K ونطاق -40 إلى +60 درجة مئوية، ويحمل حمولات Axis Q60 وBosch MIC IP وHanwha PNM-9085 وHikvision DS-2DF وDahua SD6C.",
    certification:
      "تغطي ATEX 2014/34/EU معدات الاتحاد الأوروبي، وIECEx هو النظام الدولي المقبول في أكثر من 35 دولة، ويغطي UL 1203 المواقع الخطرة وفق NEC/CEC في أمريكا الشمالية. لا تخلط بين النظامين: تستخدم أمريكا الشمالية Class/Division بينما يستخدم ATEX وIECEx مفهوم Zone. اطلب دائماً الشهادة والوسم للطراز المحدد، وتأكد من أن نطاق الشهادة يغطي كاميرتك ومدخل الكبل، لا الغلاف فقط.",
    price:
      "لا يوجد سعر عام للكاميرا المقاومة للانفجار. يعتمد العرض على الغلاف والمادة وحمولة الكاميرا ومداخل الكبل وقوس التثبيت ونطاق الشهادة والكمية والمستندات المطلوبة. أرسل تفاصيل المشروع — المنطقة ومجموعة الغاز وطراز الكاميرا ومتطلب الغسل — للحصول على عرض خاص بالمشروع بدلاً من الاعتماد على تقدير غير موثق.",
    cta: "اطلب عرضاً خاصاً بالمشروع",
  },
  es: {
    title: "Cómo funcionan las cámaras a prueba de explosión: tipos, clasificaciones y selección",
    description:
      "Cómo funcionan las carcasas de cámara a prueba de explosión: protección antideflagrante Ex d, grupos de gas, clases de temperatura, sellado IP68/IP69K y criterios de selección para cámaras en áreas peligrosas.",
    h1: "Cómo funcionan las cámaras a prueba de explosión",
    intro:
      "Una carcasa de cámara a prueba de explosión no es solo una caja sellada. Es una barrera certificada que contiene cualquier ignición interna, mantiene la cámara funcionando en una atmósfera peligrosa y está marcada para el grupo de gas, la clase de temperatura y la zona exactos para los que está aprobada. Esta guía explica los principios de protección, las clasificaciones que importan y cómo ajustar una carcasa a su cámara y emplazamiento.",
    how: "La protección más común para carcasas de cámara es Ex d (antideflagrante). La envolvente se construye con una junta antideflagrante: cualquier gas caliente o chispa de la cámara interior debe pasar por un recorrido mecanizado con precisión, lo bastante largo y ajustado para enfriar el gas por debajo de la temperatura de ignición antes de llegar a la atmósfera exterior. Nada del lado de la cámara necesita ser intrínsecamente seguro: la envolvente hace el trabajo. Ex tb cubre la misma idea para atmósferas de polvo combustible, usando una envolvente estanca al polvo que impide su entrada y limita la temperatura de superficie.",
    types:
      "Elija la geometría de la carcasa según la cámara que deba alojar. Una carcasa fija admite una cámara fija y un diámetro pequeño; una carcasa PTZ (como EXPTZ-316L Pro) lleva una cabeza motorizada de paneo/inclinación; una unidad pan-tilt (EXPTZ Pan-Tilt HD) integra el accionamiento y la envolvente en un solo cuerpo para grandes cargas de doble sensor térmico/visible. Confirme el peso útil, la longitud total y la posición de la ventana antes de especificar.",
    protection:
      "Lea el marcado Ex completo, no solo la palabra a prueba de explosión. El EXPTZ-316L Pro documentado está marcado Ex d IIC T6 Gb / Ex tb IIIC T80°C Db: protección antideflagrante Ex d para gas, protección contra polvo Ex tb, grupo de gas IIC (los gases más fácilmente inflamables como el hidrógeno), T6 (temperatura máxima de superficie 85°C) y categoría de equipo 2G/2D para Zona 1 y Zona 21. Las cajas de conexiones y prensaestopas del mismo emplazamiento usan seguridad aumentada Ex e, que evita arcos y chispas en lugar de contenerlos.",
    ratings:
      "Las dos clasificaciones que los integradores citan con más frecuencia son el grupo de gas y la clase de temperatura, y después la protección de ingreso. El grupo de gas IIA/IIB/IIC describe la facilidad con que la atmósfera se inflama; IIC es la más severa. La clase de temperatura (T1–T6) limita la temperatura máxima de superficie: T6 significa 85°C. IP68 significa que la carcasa está sellada contra inmersión continua, e IP69K añade lavado a alta presión y alta temperatura, importante en plantas marinas y químicas donde la carcasa se limpia con manguera.",
    selection:
      "Confirme cinco aspectos antes de aprobar: (1) la carga útil de la cámara y sus dimensiones, (2) la zona de instalación y el grupo de gas o polvo, (3) la clase de temperatura y el rango ambiental, (4) la protección de ingreso para el lavado y el entorno, y (5) el tipo y la posición de la entrada de cable. El EXPTZ-316L Pro documentado figura como Ex d IIC T6 Gb / Ex tb IIIC T80°C Db, IP68/IP69K, -40°C a +60°C, y admite cargas Axis Q60, Bosch MIC IP, Hanwha PNM-9085, Hikvision DS-2DF y Dahua SD6C.",
    certification:
      "ATEX 2014/34/UE cubre equipos para la UE, IECEx es el sistema internacional aceptado en más de 35 países, y UL 1203 cubre ubicaciones peligrosas NEC/CEC de Norteamérica. No confunda los dos sistemas: Norteamérica usa Clase/División, mientras que ATEX e IECEx usan Zona. Solicite siempre el certificado y el marcado del modelo exacto y confirme que el alcance del certificado cubre su cámara y prensaestopas, no solo la carcasa.",
    price:
      "No existe un precio universal para una cámara a prueba de explosión. La cotización depende de la carcasa, el material, la carga útil, los prensaestopas, el soporte de montaje, el alcance de certificación, la cantidad y la documentación solicitada. Envíe los datos del proyecto — zona, grupo de gas, modelo de cámara, requisito de lavado — para una cotización específica del proyecto sin asumir una cifra no documentada.",
    cta: "Solicitar una cotización para el proyecto",
  },
  ru: {
    title: "Как работают взрывозащищённые камеры: типы, классы и выбор",
    description:
      "Как работают взрывозащищённые корпуса камер: взрывонепроницаемая защита Ex d, газовые группы, температурные классы, герметизация IP68/IP69K и критерии выбора камер для опасных зон.",
    h1: "Как работают взрывозащищённые камеры",
    intro:
      "Взрывозащищённый корпус камеры — это не просто герметичная коробка. Это сертифицированный барьер, который сдерживает любое внутреннее воспламенение, поддерживает работу камеры в опасной атмосфере и имеет маркировку по точной газовой группе, температурному классу и зоне, для которых он одобрен. В этом руководстве объясняются принципы защиты, значимые классы и то, как подобрать корпус под вашу камеру и объект.",
    how: "Наиболее распространённая защита для корпусов камер — Ex d (взрывонепроницаемая). Корпус выполнен с взрывонепроницаемым соединением: любой горячий газ или искра от камеры внутри должны пройти точно обработанный путь, достаточно длинный и узкий, чтобы охладить газ ниже температуры воспламенения до выхода в наружную атмосферу. Со стороны камеры ничего не обязано быть искробезопасным — работу выполняет корпус. Ex tb охватывает ту же идею для горючей пыли, используя пыленепроницаемый корпус, препятствующий проникновению пыли и ограничивающий температуру поверхности.",
    types:
      "Выбирайте геометрию корпуса по камере, которую нужно разместить. Стационарный корпус принимает фиксированную камеру и малый проём; PTZ-корпус (например, EXPTZ-316L Pro) несёт моторизованную поворотно-наклонную голову; поворотно-наклонный блок (EXPTZ Pan-Tilt HD) объединяет привод и корпус в одном корпусе для больших нагрузок с двойным тепловизионным/видимым сенсором. Перед спецификацией уточните полезную нагрузку, общую длину и положение окна.",
    protection:
      "Читайте полную маркировку Ex, а не только слово «взрывозащищённый». Документированный EXPTZ-316L Pro имеет маркировку Ex d IIC T6 Gb / Ex tb IIIC T80°C Db: взрывонепроницаемая защита Ex d для газа, защита от пыли Ex tb, газовая группа IIC (наиболее легко воспламеняемые газы, например водород), T6 (максимальная температура поверхности 85°C) и категория оборудования 2G/2D для зон 1 и 21. Соединительные коробки и кабельные вводы на том же объекте используют повышенную безопасность Ex e, которая полагается на предотвращение дуг и искр, а не на их сдерживание.",
    ratings:
      "Два класса, которые интеграторы указывают чаще всего, — газовая группа и температурный класс, а затем степень защиты. Газовая группа IIA/IIB/IIC описывает, насколько легко воспламеняется атмосфера; IIC — самая строгая. Температурный класс (T1–T6) ограничивает максимальную температуру поверхности: T6 означает 85°C. IP68 означает герметичность корпуса при постоянном погружении, а IP69K добавляет мойку под высоким давлением и высокой температурой — важно на морских и химических объектах, где корпус моют шлангом.",
    selection:
      "Перед согласованием подтвердите пять позиций: (1) полезную нагрузку камеры и её габариты, (2) зону установки и газовую или пылевую группу, (3) температурный класс и диапазон окружающей температуры, (4) степень защиты для мойки и среды и (5) тип и положение кабельного ввода. Документированный EXPTZ-316L Pro указан как Ex d IIC T6 Gb / Ex tb IIIC T80°C Db, IP68/IP69K, -40°C…+60°C и несёт камеры Axis Q60, Bosch MIC IP, Hanwha PNM-9085, Hikvision DS-2DF и Dahua SD6C.",
    certification:
      "ATEX 2014/34/EU охватывает оборудование для ЕС, IECEx — международная система, признанная более чем в 35 странах, а UL 1203 охватывает опасные зоны NEC/CEC Северной Америки. Не путайте две системы: в Северной Америке используется Class/Division, тогда как ATEX и IECEx используют зоны. Всегда запрашивайте сертификат и маркировку именно выбранной модели и убедитесь, что область сертификата охватывает вашу камеру и кабельный ввод, а не только корпус.",
    price:
      "Универсальной цены на взрывозащищённую камеру нет. Стоимость предложения зависит от корпуса, материала, полезной нагрузки камеры, кабельных вводов, монтажного кронштейна, области сертификации, количества и требуемой документации. Передайте данные проекта — зону, газовую группу, модель камеры, требование к мойке — для расчёта под проект, не полагаясь на неподтверждённую цифру.",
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
    path: "/guides/how-explosion-proof-cameras-work",
    title: copy.title,
    description: copy.description,
  });
}

export default async function HowExplosionProofCamerasWorkPage({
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
            ? "Technical Guide"
            : locale === "ar"
              ? "دليل فني"
              : locale === "es"
                ? "Guía técnica"
                : "Техническое руководство"}
        </p>
        <h1 className="mt-4 font-sans text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
          {copy.h1}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400">{copy.intro}</p>

        <section className="mt-12 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">
            {locale === "en"
              ? "How the protection works"
              : locale === "ar"
                ? "كيف تعمل الحماية"
                : locale === "es"
                  ? "Cómo funciona la protección"
                  : "Как работает защита"}
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.how}</p>
        </section>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h2 className="font-sans text-2xl font-bold text-zinc-100">
              {locale === "en"
                ? "Types"
                : locale === "ar"
                  ? "الأنواع"
                  : locale === "es"
                    ? "Tipos"
                    : "Типы"}
            </h2>
            <p className="mt-4 leading-7 text-zinc-400">{copy.types}</p>
          </section>
          <section className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h2 className="font-sans text-2xl font-bold text-zinc-100">
              {locale === "en"
                ? "Protection types"
                : locale === "ar"
                  ? "أنواع الحماية"
                  : locale === "es"
                    ? "Tipos de protección"
                    : "Типы защиты"}
            </h2>
            <p className="mt-4 leading-7 text-zinc-400">{copy.protection}</p>
          </section>
        </div>

        <section className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">
            {locale === "en"
              ? "Ratings that matter"
              : locale === "ar"
                ? "التصنيفات المهمة"
                : locale === "es"
                  ? "Clasificaciones importantes"
                  : "Значимые классы"}
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.ratings}</p>
        </section>

        <section className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-6">
          <h2 className="font-sans text-2xl font-bold text-zinc-100">
            {locale === "en"
              ? "How to select the housing"
              : locale === "ar"
                ? "كيفية اختيار الغلاف"
                : locale === "es"
                  ? "Cómo seleccionar la carcasa"
                  : "Как выбрать корпус"}
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">{copy.selection}</p>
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
