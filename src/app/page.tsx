import Image from "next/image";
import Link from "next/link";
import CategoryCard from "../components/CategoryCard";
import CourseCatalog from "../components/CourseCatalog";
import MotionCard from "../components/anim/MotionCard";
import RatingStars from "../components/RatingStars";
import {
  ArrowLeftIcon,
  LayersIcon,
  PlayIcon,
  ShieldCheckIcon,
} from "../components/Icons";
import { categories, packages } from "../lib/data";

const features = [
  {
    title: "پیش‌نمایش رایگان پیش از خرید",
    desc: "بخشی از تدریس هر دوره را پیش از ثبت‌نام مشاهده کنید تا با کیفیت و شیوه بیان استاد آشنا شوید.",
    icon: PlayIcon,
  },
  {
    title: "دسترسی دائمی و ساختارمند",
    desc: "تمامی جلسات به صورت فصل‌بندی‌شده در کتابخانه کاربری شما ذخیره و همیشه در دسترس خواهند بود.",
    icon: LayersIcon,
  },
  {
    title: "پرداخت ایمن و پشتیبانی مستقیم",
    desc: "تسویه از طریق درگاه‌های معتبر همراه با پشتیبانی آموزشی برای رفع ابهام‌های فنی و درسی.",
    icon: ShieldCheckIcon,
  },
];

const testimonials = [
  {
    name: "مهدی کریمی",
    course: "مبانی جبر و معادلات",
    rating: 5,
    quote:
      "شیوه تدریس کاملاً مفهومی و بدون اتلاف وقت است. تمام مباحثی که ماه‌ها برایم مبهم بود در چند جلسه روشن شد.",
  },
  {
    name: "امیرحسین مرادی",
    course: "مقدمه‌ای بر مکانیک کلاسیک",
    rating: 5,
    quote:
      "به جای حفظ کردن ده فرمول مختلف، منطق رسم دیاگرام نیرو را یاد گرفتم. برای امتحانات نهایی و آزمون‌ها عالی بود.",
  },
  {
    name: "نگین شریفی",
    course: "مروری جامع بر شیمی آلی",
    rating: 5,
    quote:
      "دسته‌بندی واکنش‌ها و نام‌گذاری ترکیبات آلی خیلی منظم و تمیز ارائه شده. بهترین منبع جمع‌بندی که تا امروز دیده‌ام.",
  },
];

export default function Home() {
  const totalLessons = packages.reduce((sum, p) => sum + p.lessonsCount, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Editorial Hero */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>معاونت آموزش • سامانه آموزش ویدیویی</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-foreground leading-[1.3]">
              یادگیری عمیق دروس پایه،{" "}
              <span className="text-accent">منظم و بدون حاشیه</span>
            </h1>

            <p className="text-base text-muted leading-8 max-w-xl">
              در سفیران مهارت، دوره‌های ویدیویی با تمرکز بر فهم دقیق مفاهیم،
              سرفصل‌بندی استاندارد و امکان مشاهده پیش‌نمایش رایگان پیش از خرید
              ارائه می‌شوند.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#courses"
                className="btn-primary inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold"
              >
                <span>مشاهده دوره‌ها</span>
                <ArrowLeftIcon size={16} />
              </a>
              <Link
                href="/categories"
                className="btn-secondary inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-medium"
              >
                مرور دسته‌بندی‌ها
              </Link>
            </div>

            {/* Grounded metrics strip */}
            <div className="pt-6 border-t border-border grid grid-cols-3 gap-6 max-w-md">
              <div>
                <div className="text-xl font-bold text-foreground tabular-nums">
                  {totalLessons.toLocaleString("fa-IR")}+
                </div>
                <div className="text-xs text-muted mt-0.5">جلسه ویدیویی</div>
              </div>
              <div>
                <div className="text-xl font-bold text-foreground tabular-nums">
                  ۴٫۶ از ۵
                </div>
                <div className="text-xs text-muted mt-0.5">میانگین رضایت</div>
              </div>
              <div>
                <div className="text-xl font-bold text-foreground">دائمی</div>
                <div className="text-xs text-muted mt-0.5">دسترسی به دوره‌ها</div>
              </div>
            </div>
          </div>

          <MotionCard className="lg:col-span-5">
            <div className="surface-card overflow-hidden">
              <div className="relative aspect-[4/3] w-full bg-surface-subtle">
                <Image
                  src="/window.jpeg"
                  alt="فضای آموزشی سفیران مهارت"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-4 bg-surface border-t border-border">
                <div>
                  <div className="text-xs font-semibold text-foreground">
                    تدریس مفهومی علوم پایه
                  </div>
                  <div className="text-[11px] text-muted mt-0.5">
                    ریاضی، فیزیک و شیمی با کیفیت تصویر بالا
                  </div>
                </div>
                <Link
                  href="/packages/algebra-basics"
                  className="text-xs font-semibold text-accent hover:underline underline-offset-4 shrink-0"
                >
                  پیشنهاد ویژه
                </Link>
              </div>
            </div>
          </MotionCard>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="py-12 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <MotionCard key={item.title} delay={idx * 0.05}>
                <div className="surface-card p-6 h-full">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent mb-4">
                    <Icon size={19} />
                  </div>
                  <h2 className="text-base font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="text-sm text-muted mt-2 leading-7">
                    {item.desc}
                  </p>
                </div>
              </MotionCard>
            );
          })}
        </div>
      </section>

      {/* Filterable Course Catalog */}
      <section id="courses" className="py-14 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <div className="text-xs font-semibold text-accent mb-1.5">
              فهرست دوره‌ها
            </div>
            <h2 className="text-2xl font-bold text-foreground">
              پکیج‌های آموزشی آماده یادگیری
            </h2>
          </div>
          <p className="text-sm text-muted">
            دوره مورد نظر خود را بر اساس درس یا عنوان جستجو کنید.
          </p>
        </div>

        <CourseCatalog packages={packages} categories={categories} />
      </section>

      {/* Categories */}
      <section className="py-12 border-t border-border">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-semibold text-accent mb-1.5">
              مسیرهای یادگیری
            </div>
            <h2 className="text-2xl font-bold text-foreground">
              دسته‌بندی موضوعی دروس
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-sm font-medium text-muted hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
          >
            <span>همه دسته‌بندی‌ها</span>
            <ArrowLeftIcon size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <CategoryCard key={cat.id} category={cat} delay={idx * 0.05} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 border-t border-border">
        <div className="mb-8">
          <div className="text-xs font-semibold text-accent mb-1.5">
            بازخورد دانش‌پذیران
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            تجربه فراگیران از دوره‌ها
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <MotionCard key={item.name} delay={idx * 0.05}>
              <figure className="surface-card p-6 h-full flex flex-col justify-between">
                <div>
                  <RatingStars value={item.rating} size={14} />
                  <blockquote className="text-sm text-foreground/90 mt-4 leading-7">
                    «{item.quote}»
                  </blockquote>
                </div>
                <figcaption className="mt-6 pt-4 border-t border-border">
                  <div className="text-sm font-semibold text-foreground">
                    {item.name}
                  </div>
                  <div className="text-xs text-muted mt-0.5">{item.course}</div>
                </figcaption>
              </figure>
            </MotionCard>
          ))}
        </div>
      </section>
    </div>
  );
}
