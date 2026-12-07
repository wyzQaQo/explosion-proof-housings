import type { Locale } from "@/i18n/routing";
import faqsAr from "@/data/locales/ar/faqs.json";
import faqsEs from "@/data/locales/es/faqs.json";
import faqsRu from "@/data/locales/ru/faqs.json";

type FAQ = { question: string; answer: string };
type Copy = {
  nav: Record<string, string>;
  ui: Record<string, string>;
  page: Record<string, string>;
  faqTitle: Record<string, string>;
};

const copy: Record<Locale, Copy> = {
  en: {
    nav: { home: "Home", products: "Products", solutions: "Solutions", certifications: "Certifications", contact: "Contact", getQuote: "Request Quote" },
    ui: { home: "Home", products: "Products", solutions: "Solutions", certifications: "Certifications", contact: "Contact", request: "Request a Quote", view: "View Details", specs: "View Specs", browse: "Browse Products", features: "Key Features", where: "Where It Is Used", parameters: "Core Parameters", comparison: "Comparison", faq: "Frequently Asked Questions", submit: "Submit Project", contactEngineering: "Contact Engineering", challenge: "Operating Challenges in This Environment", solution: "Our Solution", recommended: "Recommended Products", related: "Related Products", certificationCheck: "Certification Check", catalog: "Product Catalog", allProducts: "All Products", cameraHousing: "Camera Housing", marineGrade: "Marine-Grade", exLight: "Ex-Proof Light", junctionBox: "Junction Box", cableGland: "Cable Gland", search: "Search products, materials, certifications...", noResults: "No products match your criteria.", clearFilters: "Clear filters", viewSpecs: "VIEW TECHNICAL SPECS", industrySolutions: "Industry Solutions", fullSolution: "VIEW FULL SOLUTION", certifiedProducts: "CERTIFIED PRODUCTS", relatedResources: "RELATED RESOURCES", compliance: "COMPLIANCE & CERTIFICATION", certificationReports: "Certifications and Test Reports", qualityAssurance: "Quality Assurance Infrastructure", equipmentMarking: "EQUIPMENT MARKING EXAMPLE", browseCategories: "PRODUCT CATEGORIES", homeBreadcrumb: "Home", contactTitle: "CONTACT ENGINEERING", inquiryForm: "PROJECT INQUIRY FORM", required: "All fields marked * are required", inquiryReceived: "INQUIRY RECEIVED", directContact: "DIRECT CONTACT", secureUpload: "SECURE CAD UPLOAD", workingHours: "Working Hours", email: "Email", phone: "Phone", address: "Address", productInterest: "PRODUCT INTEREST", message: "MESSAGE", submitInquiry: "SUBMIT INQUIRY", submitting: "SUBMITTING...", browseProducts: "BROWSE PRODUCTS", certifiedProductsStat: "Certified Products", countriesStat: "Countries Deployed", engineersStat: "Engineers Worldwide", rdStat: "Years of R&D", viewAllProducts: "VIEW ALL PRODUCTS", submitCad: "SUBMIT CAD / RFQ", models: "Models", material: "Material", exRating: "EX RATING", ipRating: "IP RATING", tempRange: "TEMP RANGE", usdUnit: "USD / unit", requestCad: "REQUEST CAD QUOTATION", datasheet: "DOWNLOAD DATASHEET", volumePricing: "Volume pricing available for 10+ units. Contact us for EPC project quotations.", browseCategory: "BROWSE ALL PRODUCTS", environments: "ENVIRONMENTS SERVED" },
    page: { homeLabel: "ENGINEERED FOR HAZARDOUS AREAS", productsLabel: "HAZARDOUS AREA PRODUCTS", productsTitle: "Explosion-Proof Camera Housings and Hazardous-Area Equipment", solutionsLabel: "INDUSTRY SOLUTIONS", solutionsTitle: "Hazardous-Area Surveillance Solutions by Industry", certificationsLabel: "COMPLIANCE & CERTIFICATION", certificationsTitle: "ATEX IECEx Certification for Explosion-Proof Equipment", contactLabel: "CONTACT ENGINEERING", contactTitle: "Explosion-Proof Housing Quotation" },
    faqTitle: { homepage: "Hazardous-Area Equipment FAQ", products: "Explosion-Proof Equipment FAQ", solutions: "Hazardous Area Solutions FAQ", certifications: "Explosion-Proof Certification FAQ", contact: "RFQ & Project FAQ" },
  },
  ar: {
    nav: { home: "الرئيسية", products: "المنتجات", solutions: "الحلول", certifications: "الشهادات", contact: "اتصل بنا", getQuote: "اطلب عرض سعر" },
    ui: { home: "الرئيسية", products: "المنتجات", solutions: "الحلول", certifications: "الشهادات", contact: "اتصل بنا", request: "اطلب عرض سعر", view: "عرض التفاصيل", specs: "عرض المواصفات", browse: "تصفح المنتجات", features: "الميزات الرئيسية", where: "مجالات الاستخدام", parameters: "المعلمات الأساسية", comparison: "مقارنة", faq: "الأسئلة الشائعة", submit: "إرسال متطلبات المشروع", contactEngineering: "تواصل مع الهندسة", challenge: "تحديات التشغيل في هذه البيئة", solution: "حلنا", recommended: "المنتجات الموصى بها", related: "منتجات ذات صلة", certificationCheck: "مراجعة الشهادة", catalog: "كتالوج المنتجات", allProducts: "كل المنتجات", cameraHousing: "غلاف الكاميرا", marineGrade: "بحري", exLight: "مصباح مقاوم للانفجار", junctionBox: "صندوق توصيل", cableGland: "مُدخل كبل", search: "ابحث عن المنتجات والمواد والشهادات...", noResults: "لا توجد منتجات مطابقة.", clearFilters: "مسح الفلاتر", viewSpecs: "عرض المواصفات الفنية", industrySolutions: "حلول حسب القطاع", fullSolution: "عرض الحل الكامل", certifiedProducts: "المنتجات المعتمدة", relatedResources: "موارد ذات صلة", compliance: "الامتثال والشهادات", certificationReports: "الشهادات وتقارير الاختبار", qualityAssurance: "بنية ضمان الجودة", equipmentMarking: "مثال على وسم المعدات", browseCategories: "فئات المنتجات", homeBreadcrumb: "الرئيسية", contactTitle: "تواصل مع الهندسة", inquiryForm: "نموذج استفسار المشروع", required: "كل الحقول التي تحمل * مطلوبة", inquiryReceived: "تم استلام الاستفسار", directContact: "اتصال مباشر", secureUpload: "رفع CAD آمن", workingHours: "ساعات العمل", email: "البريد الإلكتروني", phone: "الهاتف", address: "العنوان", productInterest: "المنتج المطلوب", message: "الرسالة", submitInquiry: "إرسال الاستفسار", submitting: "جارٍ الإرسال...", browseProducts: "تصفح المنتجات", certifiedProductsStat: "المنتجات المعتمدة", countriesStat: "الدول التي نُفذت فيها المشاريع", engineersStat: "مهندسون حول العالم", rdStat: "سنوات البحث والتطوير", viewAllProducts: "عرض كل المنتجات", submitCad: "إرسال CAD / RFQ", models: "طرازات", material: "المادة", exRating: "تصنيف Ex", ipRating: "تصنيف IP", tempRange: "نطاق الحرارة", usdUnit: "USD / الوحدة", requestCad: "طلب عرض CAD", datasheet: "تحميل ورقة البيانات", volumePricing: "تتوفر أسعار الكمية لـ10+ وحدات. تواصلوا معنا لعروض مشاريع EPC.", browseCategory: "تصفح كل المنتجات", environments: "البيئات المخدومة" },
    page: { homeLabel: "مصمم للمناطق الخطرة", productsLabel: "منتجات المناطق الخطرة", productsTitle: "أغلفة كاميرات مقاومة للانفجار ومعدات المناطق الخطرة", solutionsLabel: "حلول حسب القطاع", solutionsTitle: "حلول المراقبة للمناطق الخطرة حسب القطاع", certificationsLabel: "الامتثال والشهادات", certificationsTitle: "شهادات ATEX وIECEx للمعدات المقاومة للانفجار", contactLabel: "تواصل مع الهندسة", contactTitle: "طلب عرض سعر لغلاف مقاوم للانفجار" },
    faqTitle: { homepage: "الأسئلة الشائعة حول معدات المناطق الخطرة", products: "الأسئلة الشائعة حول المعدات المقاومة للانفجار", solutions: "الأسئلة الشائعة حول حلول المناطق الخطرة", certifications: "الأسئلة الشائعة حول شهادات المعدات المقاومة للانفجار", contact: "الأسئلة الشائعة حول طلبات الأسعار والمشاريع" },
  },
  es: {
    nav: { home: "Inicio", products: "Productos", solutions: "Soluciones", certifications: "Certificaciones", contact: "Contacto", getQuote: "Solicitar presupuesto" },
    ui: { home: "Inicio", products: "Productos", solutions: "Soluciones", certifications: "Certificaciones", contact: "Contacto", request: "Solicitar presupuesto", view: "Ver detalles", specs: "Ver especificaciones", browse: "Explorar productos", features: "Características principales", where: "Dónde se utiliza", parameters: "Parámetros principales", comparison: "Comparación", faq: "Preguntas frecuentes", submit: "Enviar requisitos del proyecto", contactEngineering: "Contactar con ingeniería", challenge: "Retos operativos de este entorno", solution: "Nuestra solución", recommended: "Productos recomendados", related: "Productos relacionados", certificationCheck: "Comprobación de certificación", catalog: "Catálogo de productos", allProducts: "Todos los productos", cameraHousing: "Carcasa de cámara", marineGrade: "Grado Marino", exLight: "Luz antideflagrante", junctionBox: "Caja de conexiones", cableGland: "Prensaestopas", search: "Buscar productos, materiales y certificaciones...", noResults: "Ningún producto coincide.", clearFilters: "Limpiar filtros", viewSpecs: "VER ESPECIFICACIONES TÉCNICAS", industrySolutions: "Soluciones por industria", fullSolution: "VER SOLUCIÓN COMPLETA", certifiedProducts: "PRODUCTOS CERTIFICADOS", relatedResources: "RECURSOS RELACIONADOS", compliance: "CUMPLIMIENTO Y CERTIFICACIÓN", certificationReports: "Certificaciones e informes de ensayo", qualityAssurance: "Infraestructura de garantía de calidad", equipmentMarking: "EJEMPLO DE MARCADO DEL EQUIPO", browseCategories: "CATEGORÍAS DE PRODUCTO", homeBreadcrumb: "Inicio", contactTitle: "CONTACTAR CON INGENIERÍA", inquiryForm: "FORMULARIO DE CONSULTA DEL PROYECTO", required: "Todos los campos con * son obligatorios", inquiryReceived: "CONSULTA RECIBIDA", directContact: "CONTACTO DIRECTO", secureUpload: "CARGA CAD SEGURA", workingHours: "Horario laboral", email: "Correo", phone: "Teléfono", address: "Dirección", productInterest: "PRODUCTO DE INTERÉS", message: "MENSAJE", submitInquiry: "ENVIAR CONSULTA", submitting: "ENVIANDO...", browseProducts: "EXPLORAR PRODUCTOS", certifiedProductsStat: "Productos certificados", countriesStat: "Países con proyectos ejecutados", engineersStat: "Ingenieros en todo el mundo", rdStat: "Años de I+D", viewAllProducts: "VER TODOS LOS PRODUCTOS", submitCad: "ENVIAR CAD / RFQ", models: "Modelos", material: "Material", exRating: "Clasificación Ex", ipRating: "Clasificación IP", tempRange: "RANGO DE TEMPERATURA", usdUnit: "USD / unidad", requestCad: "SOLICITAR COTIZACIÓN CAD", datasheet: "DESCARGAR FICHA TÉCNICA", volumePricing: "Precios por volumen disponibles para 10+ unidades. Contáctenos para cotizaciones de proyectos EPC.", browseCategory: "EXPLORAR TODOS LOS PRODUCTOS", environments: "ENTORNOS ATENDIDOS" },
    page: { homeLabel: "DISEÑADO PARA ÁREAS PELIGROSAS", productsLabel: "PRODUCTOS PARA ÁREAS PELIGROSAS", productsTitle: "Carcasas de cámaras a prueba de explosión y equipos para áreas peligrosas", solutionsLabel: "SOLUCIONES POR INDUSTRIA", solutionsTitle: "Soluciones de vigilancia para áreas peligrosas por industria", certificationsLabel: "CUMPLIMIENTO Y CERTIFICACIÓN", certificationsTitle: "Certificación ATEX e IECEx para equipos a prueba de explosión", contactLabel: "CONTACTAR CON INGENIERÍA", contactTitle: "Solicitud de cotización de carcasa a prueba de explosión" },
    faqTitle: { homepage: "Preguntas frecuentes sobre equipos para áreas peligrosas", products: "Preguntas frecuentes sobre equipos a prueba de explosión", solutions: "Preguntas frecuentes sobre soluciones para áreas peligrosas", certifications: "Preguntas frecuentes sobre certificación de equipos a prueba de explosión", contact: "Preguntas frecuentes sobre solicitudes y proyectos" },
  },
  ru: {
    nav: { home: "Главная", products: "Продукция", solutions: "Решения", certifications: "Сертификаты", contact: "Контакты", getQuote: "Запросить цену" },
    ui: { home: "Главная", products: "Продукция", solutions: "Решения", certifications: "Сертификаты", contact: "Контакты", request: "Запросить предложение", view: "Подробнее", specs: "Смотреть характеристики", browse: "Перейти к продукции", features: "Основные характеристики", where: "Области применения", parameters: "Основные параметры", comparison: "Сравнение", faq: "Часто задаваемые вопросы", submit: "Отправить требования проекта", contactEngineering: "Связаться с инженерами", challenge: "Эксплуатационные задачи в этой среде", solution: "Наше решение", recommended: "Рекомендуемые изделия", related: "Похожие изделия", certificationCheck: "Проверка сертификата", catalog: "Каталог продукции", allProducts: "Вся продукция", cameraHousing: "Корпус камеры", marineGrade: "Морское исполнение", exLight: "Взрывозащищённый светильник", junctionBox: "Соединительная коробка", cableGland: "Кабельный ввод", search: "Поиск продукции, материалов и сертификатов...", noResults: "Подходящие изделия не найдены.", clearFilters: "Сбросить фильтры", viewSpecs: "ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ", industrySolutions: "РЕШЕНИЯ ПО ОТРАСЛЯМ", fullSolution: "ПОЛНОЕ РЕШЕНИЕ", certifiedProducts: "СЕРТИФИЦИРОВАННЫЕ ИЗДЕЛИЯ", relatedResources: "СВЯЗАННЫЕ РЕСУРСЫ", compliance: "СООТВЕТСТВИЕ И СЕРТИФИКАЦИЯ", certificationReports: "Сертификаты и отчёты испытаний", qualityAssurance: "Инфраструктура обеспечения качества", equipmentMarking: "ПРИМЕР МАРКИРОВКИ ОБОРУДОВАНИЯ", browseCategories: "КАТЕГОРИИ ПРОДУКЦИИ", homeBreadcrumb: "Главная", contactTitle: "СВЯЗАТЬСЯ С ИНЖЕНЕРАМИ", inquiryForm: "ФОРМА ЗАПРОСА ПО ПРОЕКТУ", required: "Все поля со знаком * обязательны", inquiryReceived: "ЗАПРОС ПОЛУЧЕН", directContact: "ПРЯМОЙ КОНТАКТ", secureUpload: "БЕЗОПАСНАЯ ЗАГРУЗКА CAD", workingHours: "Рабочее время", email: "Почта", phone: "Телефон", address: "Адрес", productInterest: "ИНТЕРЕСУЮЩЕЕ ИЗДЕЛИЕ", message: "СООБЩЕНИЕ", submitInquiry: "ОТПРАВИТЬ ЗАПРОС", submitting: "ОТПРАВКА...", browseProducts: "ПЕРЕЙТИ К ПРОДУКЦИИ", certifiedProductsStat: "Сертифицированные изделия", countriesStat: "Стран с выполненными проектами", engineersStat: "Инженеров по миру", rdStat: "Лет НИОКР", viewAllProducts: "ВСЯ ПРОДУКЦИЯ", submitCad: "ОТПРАВИТЬ CAD / RFQ", models: "Модели", material: "Материал", exRating: "Рейтинг Ex", ipRating: "Рейтинг IP", tempRange: "ДИАПАЗОН ТЕМПЕРАТУР", usdUnit: "USD / единица", requestCad: "ЗАПРОСИТЬ РАСЧЁТ CAD", datasheet: "СКАЧАТЬ ТЕХНИЧЕСКИЙ ЛИСТ", volumePricing: "Цены при заказе от 10 единиц. Свяжитесь с нами для расчёта EPC-проектов.", browseCategory: "ВСЯ ПРОДУКЦИЯ", environments: "ОБСЛУЖИВАЕМЫЕ СРЕДЫ" },
    page: { homeLabel: "РАЗРАБОТАНО ДЛЯ ОПАСНЫХ ЗОН", productsLabel: "ПРОДУКЦИЯ ДЛЯ ОПАСНЫХ ЗОН", productsTitle: "Взрывозащищённые корпуса камер и оборудование для опасных зон", solutionsLabel: "РЕШЕНИЯ ПО ОТРАСЛЯМ", solutionsTitle: "Решения для наблюдения в опасных зонах по отраслям", certificationsLabel: "СООТВЕТСТВИЕ И СЕРТИФИКАЦИЯ", certificationsTitle: "Сертификация ATEX и IECEx для взрывозащищённого оборудования", contactLabel: "СВЯЗАТЬСЯ С ИНЖЕНЕРАМИ", contactTitle: "Запрос предложения на взрывозащищённый корпус" },
    faqTitle: { homepage: "Частые вопросы об оборудовании для опасных зон", products: "Частые вопросы о взрывозащищённом оборудовании", solutions: "Частые вопросы о решениях для опасных зон", certifications: "Частые вопросы о сертификации взрывозащищённого оборудования", contact: "Частые вопросы о запросах и проектах" },
  },
};

export function getCopy(locale: string): Copy {
  const selected = copy[(locale as Locale) in copy ? locale as Locale : "en"];
  const extraUi: Record<string, string> = locale === "ar"
    ? { technicalGuide: "دليل فني", atExCertified: "معتمد ATEX", surfaceFinish: "التشطيب السطحي", weight: "الوزن", temperatureRange: "نطاق الحرارة", completePackage: "استكمل حزمتك", certificationDocuments: "وثائق الاعتماد", material: "المادة", exRating: "تصنيف Ex", ipRating: "تصنيف IP", tempRange: "نطاق الحرارة", requestCad: "طلب عرض CAD", datasheet: "تحميل ورقة البيانات", browseCategory: "تصفح كل المنتجات", environments: "البيئات المخدومة", parameters: "المعلمات الأساسية", features: "الميزات الرئيسية", faq: "الأسئلة الشائعة", comparison: "مقارنة", where: "مجالات الاستخدام", viewAllProducts: "عرض كل المنتجات", submitCad: "إرسال CAD / RFQ", models: "الطرازات", related: "منتجات ذات صلة", specs: "المواصفات", submit: "إرسال متطلبات المشروع" }
    : locale === "es"
      ? { technicalGuide: "Guía técnica", atExCertified: "CERTIFICADO ATEX", surfaceFinish: "Acabado superficial", weight: "Peso", temperatureRange: "Rango de temperatura", completePackage: "COMPLETE SU PAQUETE", certificationDocuments: "DOCUMENTOS DE CERTIFICACIÓN", material: "Material", exRating: "Clasificación Ex", ipRating: "Clasificación IP", tempRange: "RANGO DE TEMPERATURA", requestCad: "SOLICITAR COTIZACIÓN CAD", datasheet: "DESCARGAR FICHA TÉCNICA", browseCategory: "EXPLORAR TODOS LOS PRODUCTOS", environments: "ENTORNOS ATENDIDOS", parameters: "Parámetros principales", features: "Características principales", faq: "Preguntas frecuentes", comparison: "Comparación", where: "Dónde se utiliza", viewAllProducts: "VER TODOS LOS PRODUCTOS", submitCad: "ENVIAR CAD / RFQ", models: "Modelos", related: "Productos relacionados", specs: "Especificaciones", submit: "Enviar requisitos del proyecto" }
      : locale === "ru"
        ? { technicalGuide: "Техническое руководство", atExCertified: "СЕРТИФИЦИРОВАНО ATEX", surfaceFinish: "Отделка поверхности", weight: "Масса", temperatureRange: "Диапазон температур", completePackage: "СОБЕРИТЕ ПОЛНЫЙ КОМПЛЕКТ", certificationDocuments: "СЕРТИФИКАЦИОННЫЕ ДОКУМЕНТЫ", material: "Материал", exRating: "Рейтинг Ex", ipRating: "Рейтинг IP", tempRange: "ДИАПАЗОН ТЕМПЕРАТУР", requestCad: "ЗАПРОСИТЬ РАСЧЁТ CAD", datasheet: "СКАЧАТЬ СПЕЦИФИКАЦИЮ", browseCategory: "ВСЯ ПРОДУКЦИЯ", environments: "ОБСЛУЖИВАЕМЫЕ СРЕДЫ", parameters: "Основные параметры", features: "Основные характеристики", faq: "Частые вопросы", comparison: "Сравнение", where: "Области применения", viewAllProducts: "ВСЯ ПРОДУКЦИЯ", submitCad: "ОТПРАВИТЬ CAD / RFQ", models: "Модели", related: "Похожие изделия", specs: "Характеристики", submit: "Отправить требования проекта" }
        : { technicalGuide: "Technical Guide", atExCertified: "ATEX CERTIFIED", surfaceFinish: "Surface Finish", weight: "Weight", temperatureRange: "Temperature Range", completePackage: "COMPLETE YOUR PACKAGE", certificationDocuments: "CERTIFICATION DOCUMENTS" };
  return { ...selected, ui: { ...copy.en.ui, ...extraUi, ...selected.ui } };
}

const faqTranslations: Partial<Record<Locale, Record<string, FAQ[]>>> = {
  ar: {
    homepage: [
      { question: "ما هو غلاف الكاميرا المقاوم للانفجار؟", answer: "هو غلاف من الفولاذ المقاوم للصدأ مصمم لاحتواء أي انفجار داخلي ومنع انتقال اللهب إلى الجو الخطر المحيط. تشير علامة Ex d IIC T6 Gb إلى الحماية من مخاليط غازات مجموعة IIC وحد حرارة سطحية أقل من 85°C." },
      { question: "ما الشهادات التي تحملها منتجات ExProof؟", answer: "تتضمن البيانات المنشورة ATEX 2014/34/EU وIECEx وUL 1203 وحماية IP68/IP69K وأنظمة الجودة ISO 9001:2015 وISO 14001:2015. يجب طلب حزمة الشهادة الخاصة بالطراز قبل الاعتماد." },
    ],
  },
  es: {
    homepage: [
      { question: "¿Qué es una carcasa de cámara a prueba de explosión?", answer: "Es una carcasa de acero inoxidable diseñada para contener una explosión interna y evitar que la llama se propague a la atmósfera peligrosa. La marca Ex d IIC T6 Gb indica protección para gases del grupo IIC y una temperatura superficial inferior a 85°C." },
      { question: "¿Qué certificaciones tienen los productos ExProof?", answer: "Los datos publicados incluyen ATEX 2014/34/UE, IECEx, UL 1203, protección IP68/IP69K y los sistemas de calidad ISO 9001:2015 e ISO 14001:2015. Solicite el paquete de certificación del modelo exacto antes de aprobarlo." },
    ],
  },
  ru: {
    homepage: [
      { question: "Что такое взрывозащищённый корпус камеры?", answer: "Это корпус из нержавеющей стали, рассчитанный на сдерживание внутреннего взрыва и предотвращение распространения пламени в окружающую опасную атмосферу. Маркировка Ex d IIC T6 Gb означает защиту для газов группы IIC и температуру поверхности ниже 85°C." },
      { question: "Какие сертификаты есть у изделий ExProof?", answer: "В опубликованных данных указаны ATEX 2014/34/EU, IECEx, UL 1203, защита IP68/IP69K и системы качества ISO 9001:2015 и ISO 14001:2015. Перед согласованием запросите пакет документов именно для выбранной модели." },
    ],
  },
};

// Legacy draft records retained below for reference; runtime FAQ content comes
// from the complete locale JSON files imported above.
const faqFactAddenda: Partial<Record<Locale, Record<string, string[]>>> = {
  ar: {
    homepage: [
      " وتشمل التفاصيل: 316L أو 304، اختبار ضغط هيدروستاتيكي لكل غلاف، وغازات الهيدروجين والأسيتيلين ضمن المجموعة IIC.",
      " وتشمل الشهادة الدولية قبولاً في أكثر من 35 دولة، كما تُرفق شهادات المواد EN 10204 3.1 وتقارير اختبار الضغط وFAIR البُعدي.",
      " المخازن الإقليمية في دبي (الإمارات) وهيوستن (الولايات المتحدة) ولاغوس (نيجيريا)، مع فواتير بالعملة المحلية وشحن إقليمي.",
      " وتشمل التطبيقات حفر وإنتاج النفط، ومصانع تسييل وإعادة تغويز LNG، والمنصات البحرية، وتصنيع الأدوية، ومناولة الحبوب، وكبائن رش الطلاء.",
      " كما تشمل الحزمة تتبع المواد، وتقارير الضغط، والاستعداد لتوقيع NDA متبادل قبل العرض، والامتثال للقسم 889 من NDAA."
    ],
    products: [
      " أغلفة EXPTZ معتمدة للحماية اللهبية Ex d في الأجواء الغازية Zone 1/2، بينما MarinePro/MarineCorr مقاومة لرذاذ الملح C5-M وليست ATEX.",
      " تشمل التوافقات Axis Q60/Q61/Q62/P56، Bosch MIC IP/Flexidome، Hanwha WiseNet X/PNM-9085، Hikvision DS-2DF/Darkfighter، Dahua SD6C وFLIR؛ ويستغرق حامل CNC المخصص عادة 48 ساعة.",
      " الحد الأدنى وحدة واحدة، والخصومات من 10 وحدات وأفضل سعر عند 50+؛ يبلغ EXPTZ-Economy SS304 مبلغ $950 عند 20+، والمهلة 4-6 أسابيع للقياسي و8-10 أسابيع لطلبات EPC فوق 100 وحدة.",
      " يستخدم 316L (EN 1.4404) للتآكل العالي، و304 (EN 1.4301) لتطبيقات Zone 2 الاقتصادية، وتيتانيوم Grade 2 وفق ASTM B348 بعمر تصميمي 25+ سنة في مياه البحر.",
      " تشمل المجموعة مصابيح LED معتمدة ATEX بقدرة 100W/50W، وصناديق Ex e بأربعة وستة مخارج، ومداخل كبل Ex d/Ex e من M16 إلى M40."
    ],
    solutions: [
      " Zone 1 محتملة أثناء التشغيل العادي لأكثر من 10 وأقل من 1,000 ساعة سنوياً؛ Zone 2 غير محتملة وأقل من 10 ساعات سنوياً. أغلفة Ex d IIC T6 للمنطقتين وصناديق Ex e لتطبيقات Zone 2.",
      " تتضمن مسارات اللهب فجوات بتفاوت أقل من 0.03mm، فتُبرّد الغازات قبل وصولها إلى الجو الخارجي.",
      " تشمل الصيانة فحص التآكل أو التلف، واستبدال O-ring كل عامين، وفحص ضغط مُدخل الكبل سنوياً، واختبار استمرارية التأريض وفق IEC 60079-14؛ ويُستبدل نظام الماسحة خلال 90 ثانية.",
      " النطاق القياسي المحيط -40°C إلى +60°C؛ سخان PTC يمنع التكاثف وضباب العدسة، وتصميم الحاجب يخفض الحرارة الداخلية حتى 15°C، والنطاقات الممتدة متاحة عند الطلب."
    ],
    certifications: [
      " تعني d الحماية اللهبية وفق EN 60079-1، وIIC جميع مجموعات الغاز بما فيها الهيدروجين والأسيتيلين، وT6 حرارة سطح قصوى ≤85°C، وGb مستوى حماية للمناطق 1.",
      " ATEX 2014/34/EU إلزامي في EU/EEA، بينما IECEx نظام دولي تطوعي مقبول في 35+ دولة، ومعاييره التقنية من سلسلة IEC 60079.",
      " يغطي UL 1203 Class I Division 1 و2 وفق NEC 500 وClass I Zone 1 AEx d IIC T6 وفق NEC 505؛ وتحتاج منشآت الولايات المتحدة وكندا إلى UL أو CSA.",
      " IP68 محكم الغبار ومختبر للغمر على عمق 2m لأكثر من 72 ساعة، وIP69K يضيف نفاثات 80°C بضغط 80-100 bar من أربع زوايا.",
      " يجري PMI باستخدام XRF لكل المواد، والتحقق من الموليبدينوم في 316L بأكثر من 2.5%، واختبار الضغط عند 1.5× ضغط التصميم لمدة 30 دقيقة، والتحقق CMM، وإرفاق EN 10204 3.1."
    ],
    contact: [
      " الرد القياسي خلال 12 ساعة عمل، ومراجعة CAD لحامل CNC خلال 48 ساعة، وطلبات الحزمة خلال 2-3 أيام عمل.",
      " يغطي NDA مواصفات المشروع وتفاصيل دمج الكاميرا ومواقع النشر وكل ملفات CAD والرسومات والوثائق المرفوعة بأمان.",
      " الصيغ المقبولة .STEP و.STP و.DWG و.DXF و.IGES و.STL و.PDF، بحد 50MB لكل ملف و5 ملفات؛ النقل عبر TLS 1.3 والتخزين منتهي الصلاحية تلقائياً.",
      " الشروط القياسية 30% مقدماً و70% قبل الشحن FOB Shenzhen؛ تتوفر L/C عند الاطلاع وصافي 30 يوماً، والفوترة USD وEUR وAED وNGN، وطلبات 50+ قد تكون 30/30/40%.",
      " تشمل الخدمة السعودية والإمارات ونيجيريا وأنغولا وقطر، والدعم عن بعد بالفيديو مجاني، أما الدعم الموقعي فيُسعّر حسب المكان والمدة."
    ]
  },
  es: {
    homepage: [
      " Los detalles incluyen acero 316L o 304, prueba hidrostática individual y compatibilidad con mezclas de hidrógeno y acetileno del grupo IIC.",
      " El certificado internacional se acepta en más de 35 países e incluye certificados de material EN 10204 3.1, informes de presión y FAIR dimensional.",
      " El stock regional está en Dubái (EAU), Houston (EE. UU.) y Lagos (Nigeria), con facturación en moneda local y transporte regional.",
      " Las aplicaciones incluyen perforación y producción de petróleo, plantas de licuefacción y regasificación LNG, plataformas offshore, farmacia, grano y cabinas de pintura.",
      " El paquete incluye trazabilidad, informes de presión, NDA mutuo antes de cotizar y cumplimiento de NDAA Section 889."
    ],
    products: [
      " Las carcasas EXPTZ tienen protección antideflagrante Ex d para atmósferas Zone 1/2; MarinePro/MarineCorr resiste niebla salina C5-M pero no está certificada ATEX.",
      " La compatibilidad incluye Axis Q60/Q61/Q62/P56, Bosch MIC IP/Flexidome, Hanwha WiseNet X/PNM-9085, Hikvision DS-2DF/Darkfighter, Dahua SD6C y FLIR; el soporte CNC personalizado suele tardar 48 horas.",
      " El MOQ es 1 unidad, los descuentos empiezan en 10 y el mejor precio en 50+; EXPTZ-Economy SS304 cuesta $950 con 20+, el plazo estándar es 4-6 semanas y el EPC de más de 100 unidades tarda 8-10 semanas.",
      " Se usa 316L (EN 1.4404) para alta corrosión, 304 (EN 1.4301) para Zone 2 económica y titanio Grade 2 según ASTM B348, con vida de diseño de más de 25 años en agua de mar.",
      " La gama incluye proyectores LED ATEX de 100W/50W, cajas Ex e de 4 y 6 vías y prensaestopas Ex d/Ex e de M16 a M40."
    ],
    solutions: [
      " Zone 1 es probable durante la operación normal (>10 y <1.000 horas/año); Zone 2 es improbable y dura menos de 10 horas/año. Las carcasas Ex d IIC T6 cubren ambas y las cajas Ex e se destinan a Zone 2.",
      " Los caminos de llama tienen tolerancias inferiores a 0,03mm y enfrían los gases antes de que alcancen la atmósfera exterior.",
      " El mantenimiento incluye inspección de corrosión/daños, cambio de junta tórica cada 2 años, revisión anual del prensaestopas y continuidad de tierra según IEC 60079-14; la escobilla se cambia en 90 segundos.",
      " El rango ambiente estándar es -40°C a +60°C; el calefactor PTC evita condensación y empañamiento, el parasol reduce hasta 15°C la temperatura interna y hay rangos ampliados bajo pedido."
    ],
    certifications: [
      " d significa protección antideflagrante según EN 60079-1, IIC cubre todos los grupos de gas incluidos hidrógeno y acetileno, T6 limita la superficie a ≤85°C y Gb es EPL para Zone 1.",
      " ATEX 2014/34/EU es obligatorio en EU/EEA; IECEx es un esquema internacional voluntario aceptado en más de 35 países y basado en la serie IEC 60079.",
      " UL 1203 cubre Class I Division 1/2 según NEC 500 y Class I Zone 1 AEx d IIC T6 como alternativa NEC 505; EE. UU. y Canadá requieren UL o CSA.",
      " IP68 es estanco al polvo y se prueba a 2m durante más de 72 horas; IP69K añade chorros de 80°C a 80-100 bar desde cuatro ángulos.",
      " Se realiza PMI con XRF al 100%, se comprueba >2,5% de molibdeno en 316L, prueba hidrostática a 1.5× durante 30 minutos, medición CMM y certificado EN 10204 3.1."
    ],
    contact: [
      " La respuesta estándar llega en 12 horas laborables, la revisión CAD del soporte CNC tarda 48 horas y los paquetes completos 2-3 días laborables.",
      " El NDA cubre las especificaciones del proyecto, la integración de la cámara, las ubicaciones y todos los CAD, planos y documentos subidos de forma segura.",
      " Aceptamos .STEP, .STP, .DWG, .DXF, .IGES, .STL y .PDF, con 50MB por archivo y 5 archivos; la transferencia usa TLS 1.3 y caducidad automática.",
      " Condiciones estándar: 30% al pedir y 70% antes del envío FOB Shenzhen; L/C a la vista y neto 30 días, facturación USD/EUR/AED/NGN y pedidos 50+ con posible esquema 30/30/40%.",
      " Hay soporte en Arabia Saudí, EAU, Nigeria, Angola y Qatar; la asistencia remota por vídeo es gratuita y la presencial se cotiza por lugar y duración."
    ]
  },
  ru: {
    homepage: [
      " Подробности: сталь 316L или 304, индивидуальные гидростатические испытания и пригодность для водорода и ацетилена группы IIC.",
      " Международный сертификат принимается более чем в 35 странах; поставка включает сертификаты материала EN 10204 3.1, отчёты давления и размерный FAIR.",
      " Региональные склады находятся в Дубае (ОАЭ), Хьюстоне (США) и Лагосе (Нигерия); доступны местное выставление счетов и региональная доставка.",
      " Применения включают бурение и добычу нефти, заводы сжижения и регазификации LNG, морские платформы, фармацевтику, зерно и окрасочные камеры.",
      " Пакет включает прослеживаемость, отчёты давления, взаимное NDA до предложения и соответствие NDAA Section 889."
    ],
    products: [
      " Корпуса EXPTZ имеют взрывонепроницаемую защиту Ex d для атмосфер Zone 1/2; MarinePro/MarineCorr рассчитаны на соляной туман C5-M, но не сертифицированы ATEX.",
      " Совместимы Axis Q60/Q61/Q62/P56, Bosch MIC IP/Flexidome, Hanwha WiseNet X/PNM-9085, Hikvision DS-2DF/Darkfighter, Dahua SD6C и FLIR; индивидуальный CNC-кронштейн обычно готов за 48 часов.",
      " Минимальный заказ — 1 единица, скидки от 10 и лучшие цены от 50+; EXPTZ-Economy SS304 стоит $950 при 20+, стандартный срок 4-6 недель, EPC свыше 100 единиц — 8-10 недель.",
      " 316L (EN 1.4404) применяется при высокой коррозии, 304 (EN 1.4301) — для экономичных Zone 2, титан Grade 2 по ASTM B348 — для экстремальных условий с ресурсом более 25 лет в морской воде.",
      " Линейка включает светильники ATEX 100W/50W, коробки Ex e на 4 и 6 вводов и кабельные вводы Ex d/Ex e M16–M40."
    ],
    solutions: [
      " Zone 1 вероятна при нормальной работе (>10 и <1 000 часов/год); Zone 2 маловероятна и возникает менее 10 часов/год. Ex d IIC T6 рассчитана на обе зоны, коробки Ex e — для Zone 2.",
      " Пути пламени имеют допуск менее 0,03mm и охлаждают газы до выхода во внешнюю атмосферу.",
      " Обслуживание включает осмотр коррозии/повреждений, замену O-ring каждые 2 года, ежегодную проверку кабельного ввода и непрерывности заземления по IEC 60079-14; щётка меняется за 90 секунд.",
      " Стандартный диапазон окружающей температуры -40°C…+60°C; PTC предотвращает конденсат и запотевание, солнцезащитный экран снижает внутреннюю температуру до 15°C, расширенный диапазон доступен по запросу."
    ],
    certifications: [
      " d означает взрывонепроницаемый метод по EN 60079-1, IIC охватывает все группы газа, включая водород и ацетилен, T6 ограничивает поверхность ≤85°C, Gb — уровень защиты Zone 1.",
      " ATEX 2014/34/EU обязателен в EU/EEA; IECEx — международная добровольная схема, признанная более чем в 35 странах и основанная на серии IEC 60079.",
      " UL 1203 охватывает Class I Division 1/2 по NEC 500 и Class I Zone 1 AEx d IIC T6 как альтернативную маркировку NEC 505; США и Канада требуют UL или CSA.",
      " IP68 означает пыленепроницаемость и испытание погружением на 2m более 72 часов; IP69K добавляет воду 80°C под давлением 80-100 bar с четырёх направлений.",
      " Выполняются PMI методом XRF для 100% сырья, проверка >2.5% молибдена в 316L, гидростатическое испытание 1.5× расчётного давления 30 минут, CMM и сертификат EN 10204 3.1."
    ],
    contact: [
      " Стандартный ответ — 12 рабочих часов, проверка CAD для CNC-кронштейна — 48 часов, комплексный RFQ — 2-3 рабочих дня.",
      " NDA охватывает требования проекта, интеграцию камеры, места установки, CAD, чертежи и все документы безопасной загрузки.",
      " Принимаются .STEP, .STP, .DWG, .DXF, .IGES, .STL и .PDF, до 50MB на файл и 5 файлов; передача TLS 1.3, автоматическое удаление.",
      " Стандартные условия: 30% при заказе и 70% до отгрузки FOB Shenzhen; L/C at sight и net 30, счета USD/EUR/AED/NGN, заказы 50+ возможны по схеме 30/30/40%.",
      " Выездная поддержка доступна в Саудовской Аравии, ОАЭ, Нигерии, Анголе и Катаре; видеоподдержка бесплатна, выезд рассчитывается по месту и сроку."
    ]
  }
};

export function getFaqs(locale: string, section: string, fallback: FAQ[]): FAQ[] {
  const localized = locale === "ar" ? faqsAr : locale === "es" ? faqsEs : locale === "ru" ? faqsRu : null;
  return (localized?.[section as keyof typeof localized] as FAQ[] | undefined) ?? fallback;
}
