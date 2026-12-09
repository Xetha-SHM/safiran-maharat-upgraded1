export type Category = {
  id: string;
  slug: string;
  indexLabel: string;
  title: string;
  description: string;
};

export type Teacher = {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  experienceYears: number;
  studentsCount: number;
  avatar?: string;
};

export type VideoLesson = {
  id: string;
  title: string;
  durationMinutes: number;
  isPreview?: boolean;
};

export type InitialReview = {
  id: string;
  user: string;
  rating: number;
  comment: string;
  dateLabel: string;
};

export type Package = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  categorySlug: string;
  categoryTitle: string;
  level: "مقدماتی" | "متوسط" | "پیشرفته";
  priceToman: number;
  lessonsCount: number;
  totalMinutes: number;
  lessons: VideoLesson[];
  outcomes: string[];
  thumbnail?: string;
  featured?: boolean;
  teacherName: string;
  teacherSlug: string;
  teacherAvatar?: string;
  ratingAverage: number;
  ratingCount: number;
  previewVideoUrl?: string;
  initialReviews: InitialReview[];
};

export const categories: Category[] = [
  {
    id: "cat-math",
    slug: "math",
    indexLabel: "۰۱",
    title: "ریاضی",
    description: "آموزش ساختاریافته مفاهیم پایه، جبر و تکنیک‌های حل مسئله",
  },
  {
    id: "cat-physics",
    slug: "physics",
    indexLabel: "۰۲",
    title: "فیزیک",
    description: "درک عمیق قوانین طبیعت و مکانیک با مثال‌های شهودی و کاربردی",
  },
  {
    id: "cat-chemistry",
    slug: "chemistry",
    indexLabel: "۰۳",
    title: "شیمی",
    description: "تحلیل ساختار مولکولی، شیمی آلی و مرور هدفمند نکات آزمونی",
  },
];

export const teachers: Teacher[] = [
  {
    id: "tch-ahmadi",
    slug: "ahmadi",
    name: "استاد احمدی",
    role: "مدرس ارشد علوم پایه و آمادگی آزمون",
    bio: "مدرس با بیش از ۱۰ سال سابقه تدریس تخصصی دروس ریاضی، فیزیک و شیمی در دوره‌های پایه و آمادگی آزمون‌های سراسری. تمرکز آموزشی ایشان بر انتقال مفهومی مطالب و پرهیز از حفظ‌کردن فرمول‌های پراکنده است.",
    experienceYears: 10,
    studentsCount: 1450,
    avatar: "/user.jpeg",
  },
];

export const packages: Package[] = [
  {
    id: "pkg-math-1",
    slug: "algebra-basics",
    title: "مبانی جبر و معادلات",
    subtitle: "مسیر منظم از مفاهیم پایه تا حل مسائل ترکیبی",
    description:
      "دوره‌ای فشرده و دقیق برای تسلط کامل بر ساختارهای جبری، اتحادها، معادلات و نامعادلات. تمام مباحث با حل تمرین‌های مرحله‌به‌مرحله و بررسی خطاهای رایج آموزش داده می‌شود.",
    categorySlug: "math",
    categoryTitle: "ریاضی",
    level: "مقدماتی",
    priceToman: 390000,
    lessonsCount: 12,
    totalMinutes: 215,
    lessons: [
      { id: "m1", title: "مقدمه و ساختار عبارت‌های جبری", durationMinutes: 14, isPreview: true },
      { id: "m2", title: "اتحادهای پرکاربرد و تجزیه عبارت‌ها", durationMinutes: 24 },
      { id: "m3", title: "معادلات یک‌مجهولی و روش‌های استاندارد حل", durationMinutes: 22 },
      { id: "m4", title: "معادلات درجه دوم و تحلیل دلتا", durationMinutes: 26 },
      { id: "m5", title: "نامعادلات و تعیین علامت روی محور", durationMinutes: 19 },
      { id: "m6", title: "جمع‌بندی و حل مسائل ترکیبی آزمونی", durationMinutes: 28 },
    ],
    outcomes: [
      "تسلط کامل بر ساده‌سازی و تجزیه عبارت‌های جبری",
      "تشخیص سریع بهترین روش برای حل معادلات درجه اول و دوم",
      "کاهش خطاهای محاسباتی در آزمون‌های زمان‌دار",
      "آمادگی کامل برای ورود به مباحث پیشرفته‌تر حسابان",
    ],
    featured: true,
    teacherName: "استاد احمدی",
    teacherSlug: "ahmadi",
    teacherAvatar: "/user.jpeg",
    ratingAverage: 4.7,
    ratingCount: 128,
    thumbnail: "/jabr.jpeg",
    previewVideoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    initialReviews: [
      {
        id: "rev-m1",
        user: "مهدی کریمی",
        rating: 5,
        comment: "بیان استاد بسیار منظم و بدون حاشیه است. بخش اتحادها و تجزیه برای من کاملاً جا افتاد.",
        dateLabel: "آبان ۱۴۰۵",
      },
      {
        id: "rev-m2",
        user: "سارا رضایی",
        rating: 4,
        comment: "کیفیت تدریس عالی بود، مخصوصاً مثال‌های جمع‌بندی فصل آخر که خیلی کاربردی بودند.",
        dateLabel: "مهر ۱۴۰۵",
      },
    ],
  },
  {
    id: "pkg-physics-1",
    slug: "mechanics-intro",
    title: "مقدمه‌ای بر مکانیک کلاسیک",
    subtitle: "فهم شهودی حرکت‌شناسی، نیرو و قوانین نیوتن",
    description:
      "در این دوره بدون تکیه بر حفظیات، منطق پشت قوانین حرکت نیوتن، بردارها، کار و انرژی را یاد می‌گیرید. هر جلسه شامل تحلیل نمودارها و حل مسائل استاندارد است.",
    categorySlug: "physics",
    categoryTitle: "فیزیک",
    level: "متوسط",
    priceToman: 450000,
    lessonsCount: 10,
    totalMinutes: 195,
    lessons: [
      { id: "p1", title: "مفاهیم پایه حرکت‌شناسی و نمودار مکان-زمان", durationMinutes: 18, isPreview: true },
      { id: "p2", title: "حرکت با شتاب ثابت و سقوط آزاد", durationMinutes: 23 },
      { id: "p3", title: "قوانین سه‌گانه نیوتن و رسم دیاگرام جسم آزاد", durationMinutes: 25 },
      { id: "p4", title: "اصطکاک، کشش نخ و مسائل سطوح شیب‌دار", durationMinutes: 24 },
      { id: "p5", title: "کار، انرژی جنبشی و پایستگی انرژی مکانیکی", durationMinutes: 21 },
    ],
    outcomes: [
      "توانایی رسم دقیق نمودار نیروها (دیاگرام جسم آزاد)",
      "تحلیل سریع نمودارهای حرکت‌شناسی بدون نیاز به فرمول‌های متعدد",
      "حل مسائل ترکیبی دینامیک و پایستگی انرژی",
    ],
    featured: true,
    teacherName: "استاد احمدی",
    teacherSlug: "ahmadi",
    teacherAvatar: "/user.jpeg",
    ratingAverage: 4.5,
    ratingCount: 96,
    thumbnail: "/physic.jpeg",
    previewVideoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    initialReviews: [
      {
        id: "rev-p1",
        user: "امیرحسین مرادی",
        rating: 5,
        comment: "تا قبل از این دوره همیشه با دیاگرام نیرو مشکل داشتم؛ مثال‌های سطح شیب‌دار فوق‌العاده بود.",
        dateLabel: "آبان ۱۴۰۵",
      },
    ],
  },
  {
    id: "pkg-chemistry-1",
    slug: "organic-overview",
    title: "مروری جامع بر شیمی آلی",
    subtitle: "ساختارهای کربنی، ایزومری و واکنش‌های کلیدی",
    description:
      "نقشه راهی شفاف برای درک شیمی آلی؛ از نام‌گذاری سیستماتیک و ساختارهای کربنی تا تشخیص ایزومرها و پیش‌بینی فرآورده‌های واکنش‌های مهم.",
    categorySlug: "chemistry",
    categoryTitle: "شیمی",
    level: "متوسط",
    priceToman: 420000,
    lessonsCount: 9,
    totalMinutes: 170,
    lessons: [
      { id: "c1", title: "ساختارهای کربنی و پیوندهای کووالانسی", durationMinutes: 16, isPreview: true },
      { id: "c2", title: "آلکان‌ها، آلکن‌ها و قواعد نام‌گذاری آیوپاک", durationMinutes: 22 },
      { id: "c3", title: "انواع ایزومری ساختاری و فضایی", durationMinutes: 19 },
      { id: "c4", title: "گروه‌های عاملی پرکاربرد و خواص فیزیکی", durationMinutes: 24 },
      { id: "c5", title: "واکنش‌های مهم افزایشی، جانشینی و جمع‌بندی", durationMinutes: 21 },
    ],
    outcomes: [
      "نام‌گذاری دقیق ترکیبات آلی بر اساس استاندارد آیوپاک",
      "تشخیص سریع انواع ایزومرها در سوالات تشریحی و تستی",
      "دسته‌بندی ذهنی واکنش‌های آلی برای مرور سریع پیش از آزمون",
    ],
    featured: true,
    teacherName: "استاد احمدی",
    teacherSlug: "ahmadi",
    teacherAvatar: "/user.jpeg",
    ratingAverage: 4.6,
    ratingCount: 54,
    thumbnail: "/chemist.jpeg",
    previewVideoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    initialReviews: [
      {
        id: "rev-c1",
        user: "نگین شریفی",
        rating: 5,
        comment: "دسته‌بندی گروه‌های عاملی خیلی تمیز و قابل فهم ارائه شده. برای جمع‌بندی عالیه.",
        dateLabel: "آذر ۱۴۰۵",
      },
    ],
  },
];

export function formatToman(amount: number): string {
  return `${amount.toLocaleString("fa-IR")} تومان`;
}

export function formatDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours === 0) return `${mins.toLocaleString("fa-IR")} دقیقه`;
  if (mins === 0) return `${hours.toLocaleString("fa-IR")} ساعت`;
  return `${hours.toLocaleString("fa-IR")} ساعت و ${mins.toLocaleString("fa-IR")} دقیقه`;
}

export function getFeaturedPackages(): Package[] {
  return packages.filter((p) => p.featured);
}

export function getPackagesByCategory(slug: string): Package[] {
  return packages.filter((p) => p.categorySlug === slug);
}

export function getPackageBySlug(slug: string): Package | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getTeacherBySlug(slug: string): Teacher | undefined {
  if (slug === "bayrami") return teachers[0];
  return teachers.find((t) => t.slug === slug);
}

export function getPackagesByTeacher(slug: string): Package[] {
  const normalized = slug === "bayrami" ? "ahmadi" : slug;
  return packages.filter((p) => p.teacherSlug === normalized);
}
