"use client";
import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { formatToman, getPackageBySlug } from "../../lib/data";
import { ShieldCheckIcon } from "../../components/Icons";

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-muted">
          در حال بارگذاری اطلاعات سفارش...
        </div>
      }
    >
      <CheckoutInner />
    </Suspense>
  );
}

function CheckoutInner() {
  const search = useSearchParams();
  const router = useRouter();
  const slug = search.get("package") || "";
  const pkg = getPackageBySlug(slug);

  const [coupon, setCoupon] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [gateway, setGateway] = useState<"saman" | "mellat">("saman");

  if (!pkg) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="surface-card p-8 space-y-4">
          <h1 className="text-xl font-bold text-foreground">سبد خرید خالی است</h1>
          <p className="text-sm text-muted">
            برای ثبت سفارش، ابتدا یکی از دوره‌های آموزشی را انتخاب کنید.
          </p>
          <Link
            href="/"
            className="btn-primary inline-flex h-10 items-center px-5 rounded-lg text-sm font-medium"
          >
            مشاهده دوره‌ها
          </Link>
        </div>
      </div>
    );
  }

  const discountAmount = discountApplied ? Math.round(pkg.priceToman * 0.1) : 0;
  const finalPrice = pkg.priceToman - discountAmount;

  function applyCoupon(e: React.FormEvent) {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === "MAHARAT") {
      setDiscountApplied(true);
      setCouponError("");
    } else {
      setDiscountApplied(false);
      setCouponError("کد تخفیف معتبر نیست. (کد آزمایشی: MAHARAT)");
    }
  }

  function handlePay() {
    router.push(`/checkout/success?package=${pkg!.slug}`);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">تکمیل خرید و پرداخت</h1>
        <p className="text-sm text-muted mt-1">
          جزئیات سفارش خود را بررسی کرده و درگاه پرداخت را انتخاب کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 space-y-5">
          {/* Course summary card */}
          <div className="surface-card p-5 flex items-center gap-4">
            {pkg.thumbnail ? (
              <div className="relative h-20 w-28 shrink-0 rounded-lg overflow-hidden border border-border">
                <Image
                  src={pkg.thumbnail}
                  alt={pkg.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : null}
            <div className="min-w-0 flex-1">
              <div className="text-xs text-accent font-medium">
                {pkg.categoryTitle}
              </div>
              <div className="font-bold text-foreground mt-0.5 truncate">
                {pkg.title}
              </div>
              <div className="text-xs text-muted mt-1 tabular-nums">
                {pkg.lessonsCount.toLocaleString("fa-IR")} جلسه • مدرس:{" "}
                {pkg.teacherName}
              </div>
            </div>
          </div>

          {/* Payment gateway */}
          <div className="surface-card p-5 space-y-3">
            <h2 className="text-sm font-bold text-foreground">
              انتخاب درگاه پرداخت اینترنتی
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: "saman" as const, name: "درگاه بانکی سامان", desc: "کلیه کارت‌های عضو شتاب" },
                { id: "mellat" as const, name: "به‌پرداخت ملت", desc: "پرداخت مستقیم و آنی" },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGateway(g.id)}
                  className={`p-3.5 rounded-xl border text-right transition-colors cursor-pointer ${
                    gateway === g.id
                      ? "border-accent bg-accent-soft/60"
                      : "border-border bg-surface hover:bg-surface-subtle/50"
                  }`}
                >
                  <div className="text-sm font-semibold text-foreground">
                    {g.name}
                  </div>
                  <div className="text-xs text-muted mt-0.5">{g.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Coupon */}
          <form onSubmit={applyCoupon} className="surface-card p-5 space-y-2.5">
            <label className="block text-sm font-semibold text-foreground">
              کد تخفیف دارید؟
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                dir="ltr"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="MAHARAT"
                className="input-field flex-1 h-10 px-3 text-sm text-left font-mono"
              />
              <button
                type="submit"
                className="btn-secondary h-10 px-4 rounded-lg text-sm font-medium cursor-pointer"
              >
                اعمال کد
              </button>
            </div>
            {couponError ? (
              <p className="text-xs text-red-600 dark:text-red-400">
                {couponError}
              </p>
            ) : null}
            {discountApplied ? (
              <p className="text-xs text-accent font-medium">
                تخفیف ۱۰ درصدی با موفقیت اعمال شد.
              </p>
            ) : null}
          </form>
        </div>

        {/* Summary column */}
        <div className="md:col-span-5 surface-card p-6 space-y-4">
          <h2 className="text-base font-bold text-foreground">خلاصه صورتحساب</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-muted">مبلغ دوره</dt>
              <dd className="text-foreground tabular-nums">
                {formatToman(pkg.priceToman)}
              </dd>
            </div>
            {discountApplied ? (
              <div className="flex items-center justify-between text-accent">
                <dt>تخفیف (۱۰٪)</dt>
                <dd className="tabular-nums">− {formatToman(discountAmount)}</dd>
              </div>
            ) : null}
            <div className="pt-3 border-t border-border flex items-center justify-between font-bold text-base">
              <dt className="text-foreground">مبلغ قابل پرداخت</dt>
              <dd className="text-foreground tabular-nums">
                {formatToman(finalPrice)}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handlePay}
            className="btn-primary w-full h-11 rounded-lg text-sm font-semibold cursor-pointer"
          >
            پرداخت و فعال‌سازی دوره
          </button>

          <div className="flex items-center gap-2 text-xs text-muted pt-1">
            <ShieldCheckIcon size={15} className="text-accent shrink-0" />
            <span>بلافاصله پس از پرداخت، دسترسی دائمی فعال می‌شود.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
