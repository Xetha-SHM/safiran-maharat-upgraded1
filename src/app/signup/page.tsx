"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckIcon } from "../../components/Icons";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;
    setDone(true);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <div className="surface-card overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              ایجاد حساب کاربری
            </h1>
            <p className="text-sm text-muted mt-1.5">
              در چند لحظه عضو سامانه سفیران مهارت شوید.
            </p>
          </div>

          {done ? (
            <div className="rounded-xl bg-accent-soft p-5 space-y-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                <CheckIcon size={17} />
                <span>ثبت‌نام با موفقیت انجام شد</span>
              </div>
              <p className="text-xs text-muted leading-6">
                حساب کاربری شما برای «{name}» آماده است.
              </p>
              <Link
                href="/"
                className="btn-primary inline-flex h-9 items-center px-4 rounded-lg text-xs font-medium"
              >
                مشاهده دوره‌های آموزشی
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field w-full h-10 px-3 text-sm"
                  placeholder="مثلاً: رضا حسینی"
                />
              </div>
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
                <label className="block text-xs font-medium text-muted mb-1.5">
                  رمز عبور
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field w-full h-10 px-3 text-sm text-left"
                  placeholder="حداقل ۶ کاراکتر"
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full h-10 rounded-lg text-sm font-semibold cursor-pointer"
              >
                ثبت‌نام
              </button>
            </form>
          )}

          <p className="text-xs text-muted mt-6">
            قبلاً ثبت‌نام کرده‌اید؟{" "}
            <Link
              href="/login"
              className="text-foreground font-semibold hover:text-accent underline underline-offset-4"
            >
              ورود به حساب
            </Link>
          </p>
        </div>

        <div className="hidden md:block md:col-span-6 relative bg-surface-subtle border-r border-border min-h-[440px]">
          <Image
            src="/window.jpeg"
            alt="ثبت‌نام در سفیران مهارت"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
