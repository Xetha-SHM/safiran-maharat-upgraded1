"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckIcon } from "../../components/Icons";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setDone(true);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <div className="surface-card overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              ورود به سفیران مهارت
            </h1>
            <p className="text-sm text-muted mt-1.5">
              برای دسترسی به دوره‌ها و سوابق خرید خود وارد شوید.
            </p>
          </div>

          {done ? (
            <div className="rounded-xl bg-accent-soft p-5 space-y-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                <CheckIcon size={17} />
                <span>ورود آزمایشی با موفقیت انجام شد</span>
              </div>
              <p className="text-xs text-muted leading-6">
                خوش آمدید. اکنون می‌توانید به بخش خریدهای من یا فهرست دوره‌ها
                مراجعه کنید.
              </p>
              <Link
                href="/purchases"
                className="btn-primary inline-flex h-9 items-center px-4 rounded-lg text-xs font-medium"
              >
                رفتن به خریدهای من
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">
                  نشانی ایمیل
                </label>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field w-full h-10 px-3 text-sm text-left"
                  placeholder="name@example.com"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-muted">
                    رمز عبور
                  </label>
                  <Link
                    href="/forgot"
                    className="text-xs text-accent hover:underline underline-offset-4"
                  >
                    فراموشی رمز عبور
                  </Link>
                </div>
                <input
                  type="password"
                  required
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field w-full h-10 px-3 text-sm text-left"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full h-10 rounded-lg text-sm font-semibold cursor-pointer"
              >
                ورود به حساب
              </button>
            </form>
          )}

          <p className="text-xs text-muted mt-6">
            حساب کاربری ندارید؟{" "}
            <Link
              href="/signup"
              className="text-foreground font-semibold hover:text-accent underline underline-offset-4"
            >
              ثبت‌نام در سامانه
            </Link>
          </p>
        </div>

        <div className="hidden md:block md:col-span-6 relative bg-surface-subtle border-r border-border min-h-[420px]">
          <Image
            src="/window.jpeg"
            alt="سامانه سفیران مهارت"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
