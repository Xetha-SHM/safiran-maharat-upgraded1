"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckIcon } from "../../components/Icons";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="surface-card p-8 space-y-5">
        <div>
          <h1 className="text-xl font-bold text-foreground">بازیابی رمز عبور</h1>
          <p className="text-sm text-muted mt-1.5 leading-6">
            نشانی ایمیل حساب کاربری خود را وارد کنید تا لینک تغییر رمز عبور برای
            شما ارسال شود.
          </p>
        </div>

        {sent ? (
          <div className="rounded-xl bg-accent-soft p-4 text-sm text-accent flex items-start gap-2.5">
            <CheckIcon size={17} className="mt-0.5 shrink-0" />
            <span>
              لینک بازیابی رمز عبور به نشانی <strong dir="ltr">{email}</strong>{" "}
              ارسال شد.
            </span>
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
            <button
              type="submit"
              className="btn-primary w-full h-10 rounded-lg text-sm font-semibold cursor-pointer"
            >
              ارسال لینک بازیابی
            </button>
          </form>
        )}

        <p className="text-xs text-muted pt-2 border-t border-border">
          <Link href="/login" className="hover:text-foreground underline underline-offset-4">
            بازگشت به صفحه ورود
          </Link>
        </p>
      </div>
    </div>
  );
}
