"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { CheckIcon } from "./Icons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center gap-2.5">
            <Image
              src="/faraja-TarhPro.ir.png"
              width={28}
              height={28}
              alt="نشان سفیران مهارت"
              className="object-contain"
            />
            <span className="text-base font-bold text-foreground">سفیران مهارت</span>
          </div>
          <p className="text-sm text-muted leading-7 max-w-xs">
            سامانه آموزش ویدیویی معاونت آموزش؛ طراحی‌شده برای یادگیری ساختاریافته،
            دسترسی پایدار و مرور دقیق مباحث پایه.
          </p>
        </div>

        <div className="lg:col-span-2">
          <div className="text-xs font-semibold text-foreground mb-4">
            دسترسی سریع
          </div>
          <ul className="space-y-2.5 text-sm text-muted">
            <li>
              <Link href="/categories" className="hover:text-foreground transition-colors">
                دسته‌بندی دوره‌ها
              </Link>
            </li>
            <li>
              <Link href="/purchases" className="hover:text-foreground transition-colors">
                خریدهای من
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-foreground transition-colors">
                سوالات متداول
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <div className="text-xs font-semibold text-foreground mb-4">
            راهنما و قوانین
          </div>
          <ul className="space-y-2.5 text-sm text-muted">
            <li>
              <Link href="/about" className="hover:text-foreground transition-colors">
                درباره سامانه
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-foreground transition-colors">
                تماس و پشتیبانی
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                حریم خصوصی
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                شرایط استفاده
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <div className="text-xs font-semibold text-foreground mb-2">
            اطلاع‌رسانی دوره‌های جدید
          </div>
          <p className="text-sm text-muted leading-6">
            با ثبت ایمیل، از انتشار دوره‌ها و به‌روزرسانی سرفصل‌ها مطلع شوید.
          </p>
          {subscribed ? (
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent-soft px-3.5 py-2.5 text-sm text-accent font-medium">
              <CheckIcon size={16} />
              <span>ایمیل شما با موفقیت ثبت شد.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-4 flex items-center gap-2">
              <input
                type="email"
                required
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field flex-1 h-10 px-3 text-sm text-left"
                placeholder="name@example.com"
                aria-label="نشانی ایمیل"
              />
              <button
                type="submit"
                className="btn-primary h-10 rounded-lg px-4 text-sm font-medium shrink-0 cursor-pointer"
              >
                عضویت
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 text-xs text-muted flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© ۱۴۰۵ معاونت آموزش — سامانه سفیران مهارت. تمامی حقوق محفوظ است.</p>
          <p className="font-mono text-[11px] opacity-80" dir="ltr">
            support@safiran-maharat.ir
          </p>
        </div>
      </div>
    </footer>
  );
}
