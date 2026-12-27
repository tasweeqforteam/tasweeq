/** كل محتوى صفحة الباقات: عدّل الأسعار والأعمال والنصوص من هنا بس. */

export const SITE_URL = "https://tasweeq-agency.com";
export const PAGE_PATH = "/packages";
export const WHATSAPP = "201014300054";
export const CURRENCY = "ريال";

export const formatPrice = (n: number) => n.toLocaleString("en-US");
export const waLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const GENERAL_MESSAGE =
  "مرحباً فريق تسويق 👋\nشاهدت أعمالكم وأرغب في معرفة الباقة المناسبة لعلامتي.\nاسم العلامة: \nالمجال: ";
export const packageMessage = (p: Package) =>
  `مرحباً فريق تسويق 👋\nأرغب في الباقة ${p.name} (${formatPrice(p.price)} ${CURRENCY}) لعلامتي التجارية.\nاسم العلامة: \nالمجال: `;

export interface PortfolioItem {
  slug: string;
  name: string;
  tag?: string;
  deliverables: string;
  /** أسماء الملفات داخل public/packages/portfolio، وأول صورة هي الغلاف */
  images: string[];
  /** contain = الصورة كاملة على خلفية بيضاء */
  fit?: "cover" | "contain";
}

export const PORTFOLIO: PortfolioItem[] = [
  { slug: "solaf", name: "Solaf · سُلاف", tag: "عطور", deliverables: "هوية بصرية · تغليف فاخر · حملة إطلاق", images: ["solaf-1.jpg", "solaf-2.jpg", "solaf-3.jpg", "solaf-4.jpg"] },
  { slug: "sakan", name: "Sakan", tag: "ضيافة وإقامة", deliverables: "شعار · دليل هوية · لافتات وتطبيقات", images: ["sakan-1.jpg", "sakan-2.jpg", "sakan-3.jpg", "sakan-4.jpg"] },
  { slug: "mawaeidk", name: "Mawaeidk · مواعيدك", tag: "تطبيق صحي", deliverables: "تطوير هوية · تطبيق · إعلانات ومعارض", images: ["mawaeidk-1.jpg", "mawaeidk-2.jpg", "mawaeidk-3.jpg", "mawaeidk-4.jpg"], fit: "contain" },
  { slug: "blink", name: "Blink", tag: "مستحضرات تجميل", deliverables: "هوية بصرية · تغليف منتجات · إعلانات", images: ["blink-1.jpg", "blink-2.jpg", "blink-3.jpg", "blink-4.jpg"] },
  { slug: "mhstud", name: "MH Stud", tag: "خيول", deliverables: "هوية بصرية · أيقونات · مطبوعات وتطبيقات", images: ["mhstud-1.jpg", "mhstud-2.jpg", "mhstud-3.jpg", "mhstud-4.jpg"] },
  { slug: "neemo", name: "Neemo", tag: "متجر إلكتروني", deliverables: "هوية بصرية · تطبيق · تغليف وإعلانات", images: ["neemo-1.jpg", "neemo-2.jpg", "neemo-3.jpg", "neemo-4.jpg"] },
  { slug: "keven", name: "Keven", deliverables: "هوية بصرية · مطبوعات · تغليف", images: ["keven-1.jpg", "keven-2.jpg", "keven-3.jpg"] },
  { slug: "bellarosa", name: "Bella Rosa", deliverables: "هوية بصرية · تغليف · أكياس ومطبوعات", images: ["bellarosa-1.jpg", "bellarosa-2.jpg", "bellarosa-3.jpg"] },
  { slug: "robin", name: "Robin", tag: "ملابس كاجوال", deliverables: "شعار · مطبوعات · واجهات المحلات", images: ["robin-1.jpg", "robin-2.jpg", "robin-3.jpg"] },
];

export interface Package {
  key: string;
  name: string;
  tagline: string;
  price: number;
  timeline: string;
  revisions: string;
  popular?: boolean;
  basedOn?: string;
  includes: string[];
}

export const PACKAGES: Package[] = [
  {
    key: "starter", name: "الأساسية", tagline: "لبداية قوية لمشروع جديد", price: 2500,
    timeline: "أسبوعان", revisions: "جولتا تعديل",
    includes: [
      "شعار بمفهومين، بنسخة عربية وإنجليزية",
      "نسخ الشعار: الأساسي والثانوي والأيقونة",
      "لوحة الألوان والخطوط",
      "دليل هوية مختصر",
      "كارت أعمال",
      "صورة البروفايل وأغلفة الهايلايت",
      "الملفات المفتوحة والنهائية",
    ],
  },
  {
    key: "complete", name: "المتكاملة", tagline: "هوية كاملة جاهزة للتطبيق على كل نقاط التواصل", price: 4000,
    timeline: "3–4 أسابيع", revisions: "3 جولات تعديل", popular: true, basedOn: "الأساسية",
    includes: [
      "شعار بثلاثة مفاهيم",
      "العناصر البصرية: النمط والأيقونات",
      "دليل الهوية الكامل",
      "المطبوعات: كارت، ورق رسمي، ظرف، توقيع إيميل",
      "تغليف من 2 إلى 3 منتجات: العبوة أو الليبل + الشنطة",
      "اتجاه السوشيال ميديا + 6 قوالب بوست و3 ستوري",
      "عرض الهوية على موكابات",
    ],
  },
  {
    key: "signature", name: "البريميوم", tagline: "للعلامات الفاخرة التي تحتاج حضوراً متكاملاً", price: 7500,
    timeline: "5–6 أسابيع", revisions: "4 جولات تعديل", basedOn: "المتكاملة",
    includes: [
      "شعار بأربعة مفاهيم",
      "استراتيجية البراند ونبرة الصوت",
      "تغليف من 4 إلى 6 منتجات",
      "ستيكر وورق تغليف",
      "بروشور أو فلاير + كارت شكر",
      "تصميم الواجهة واللافتات",
      "12 قالب بوست و6 ستوري",
      "شعار متحرك (موشن لوجو)",
    ],
  },
];

export const MIN_PRICE = Math.min(...PACKAGES.map((p) => p.price));

export const ADDONS: { name: string; price: number }[] = [
  { name: "تصميم تغليف لمنتج إضافي", price: 600 },
  { name: "شعار متحرك (موشن لوجو)", price: 800 },
  { name: "6 قوالب سوشيال ميديا إضافية", price: 500 },
  { name: "بروشور أو كتالوج (حتى 8 صفحات)", price: 900 },
  { name: "تصميم لافتة المحل أو الواجهة", price: 700 },
  { name: "تصميم واجهة موقع (الصفحة الرئيسية)", price: 2000 },
  { name: "جولة تعديلات إضافية", price: 300 },
];

export const REASONS: { title: string; text: string }[] = [
  { title: "أول انطباع يبيع", text: "هوية احترافية ترفع قيمة منتجك في عين العميل قبل ما يجرّبه." },
  { title: "تتذكرك بسهولة", text: "نظام بصري ثابت يخلّي علامتك مميزة بين المنافسين." },
  { title: "جاهزة لكل مكان", text: "من الكارت والعبوة إلى الإعلانات والسوشيال ميديا." },
];

export const STEPS: { title: string; text: string }[] = [
  { title: "فهم البراند", text: "نجمع المعلومات عن مشروعك وجمهورك ومنافسيك." },
  { title: "الاتجاه البصري", text: "نقدّم مفاهيم الشعار والاتجاه البصري." },
  { title: "التطوير", text: "نطوّر المفهوم المختار حسب ملاحظاتك." },
  { title: "التطبيقات", text: "نطبّق الهوية على كل عناصر الباقة." },
  { title: "التسليم", text: "نسلّم الملفات النهائية ودليل الهوية." },
];

export const TERMS: string[] = [
  "50% دفعة مقدمة لبدء العمل، و50% قبل تسليم الملفات النهائية.",
  "مدة التنفيذ تبدأ بعد استلام الدفعة المقدمة والمعلومات المطلوبة.",
  "حقوق الملفات النهائية لك بالكامل بعد سداد المبلغ.",
];
