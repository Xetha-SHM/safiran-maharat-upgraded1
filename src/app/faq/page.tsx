"use client";
import { useState } from "react";
import { ChevronDownIcon } from "../../components/Icons";

const faqs = [
  {
    q: "چگونه می‌توانم یک پکیج آموزشی را خریداری کنم؟",
    a: "کافی است وارد صفحه دوره مورد نظر شوید، پس از مشاهده پیش‌نمایش و بررسی سرفصل‌ها روی دکمه «خرید و دسترسی دائمی به دوره» کلیک کرده و پرداخت را تکمیل کنید.",
  },
  {
    q: "آیا پیش از خرید امکان دیدن نمونه تدریس وجود دارد؟",
    a: "بله؛ برای تمامی دوره‌ها پیش‌نمایش رایگان در نظر گرفته شده است تا پیش از ثبت‌نام با کیفیت تدریس و شیوه بیان استاد آشنا شوید.",
  },
  {
    q: "پس از خرید، تا چه زمانی به ویدیوها دسترسی خواهم داشت؟",
    a: "دسترسی به تمامی جلسات دوره‌های خریداری‌شده دائمی است و هر زمان می‌توانید از بخش «خریدهای من» به آن‌ها مراجعه کنید.",
  },
  {
    q: "آیا امکان ثبت دیدگاه و امتیازدهی برای دوره‌ها وجود دارد؟",
    a: "بله؛ در پایین صفحه هر دوره می‌توانید امتیاز و نظر خود را ثبت کنید تا به سایر فراگیران در انتخاب بهتر کمک شود.",
  },
  {
    q: "در صورت بروز مشکل در پرداخت یا دسترسی به دوره چه کار کنم؟",
    a: "از طریق صفحه تماس با ما یا ایمیل پشتیبانی با تیم معاونت آموزش در ارتباط باشید تا در کوتاه‌ترین زمان پیگیری شود.",
  },
];

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14">
      <div className="mb-10">
        <div className="text-xs font-semibold text-accent mb-1.5">راهنما</div>
        <h1 className="text-3xl font-bold text-foreground">سوالات متداول</h1>
        <p className="text-sm text-muted mt-2">
          پاسخ پرسش‌های پرتکرار درباره خرید، پیش‌نمایش و دسترسی به دوره‌ها.
        </p>
      </div>

      <div className="surface-card divide-y divide-border overflow-hidden">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-right hover:bg-surface-subtle/40 transition-colors cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="text-sm sm:text-base font-semibold text-foreground">
                  {item.q}
                </span>
                <ChevronDownIcon
                  size={18}
                  className={`text-muted shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-accent" : ""
                  }`}
                />
              </button>
              {isOpen ? (
                <div className="px-6 pb-5 text-sm text-muted leading-7">
                  {item.a}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
