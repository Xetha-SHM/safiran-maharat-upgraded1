import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "درباره ما",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 space-y-10">
      <header className="space-y-3 border-b border-border pb-8">
        <div className="text-xs font-semibold text-accent">معاونت آموزش</div>
        <h1 className="text-3xl font-bold text-foreground">
          درباره سامانه سفیران مهارت
        </h1>
        <p className="text-base text-muted leading-8">
          سفیران مهارت با هدف ارائه آموزش‌های ویدیویی استاندارد، منظم و در دسترس
          برای فراگیران دروس پایه طراحی شده است.
        </p>
      </header>

      <div className="space-y-6 text-sm text-foreground/90 leading-8">
        <p>
          تمرکز اصلی این سامانه بر کیفیت آموزشی و پرهیز از محتوای پراکنده است.
          هر دوره پیش از انتشار از نظر سرفصل‌بندی، شفافیت بیان و کیفیت صدا و
          تصویر بازبینی می‌شود تا فراگیر بتواند در زمان کمتر به تسلط عمیق‌تری
          دست پیدا کند.
        </p>
        <p>
          با فراهم‌کردن امکان مشاهده پیش‌نمایش رایگان برای هر پکیج، دانش‌پذیران
          می‌توانند پیش از خرید با سبک تدریس مدرس آشنا شوند و با اطمینان تصمیم
          بگیرند.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {[
          { label: "استاندارد سرفصل", value: "منطبق با مباحث پایه" },
          { label: "دسترسی به محتوا", value: "دائمی و بدون محدودیت" },
          { label: "شفافیت خرید", value: "پیش‌نمایش پیش از ثبت‌نام" },
        ].map((item) => (
          <div key={item.label} className="surface-card p-5">
            <div className="text-xs text-muted">{item.label}</div>
            <div className="text-sm font-bold text-foreground mt-1.5">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4">
        <Link
          href="/#courses"
          className="btn-primary inline-flex h-10 items-center px-5 rounded-lg text-sm font-medium"
        >
          مشاهده دوره‌های آموزشی
        </Link>
      </div>
    </div>
  );
}
