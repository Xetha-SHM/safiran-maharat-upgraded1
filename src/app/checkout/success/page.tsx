"use client";
import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { formatToman, getPackageBySlug } from "../../../lib/data";
import { CheckIcon } from "../../../components/Icons";

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl px-4 py-16 text-center text-sm text-muted">
          در حال ثبت اطلاعات خرید...
        </div>
      }
    >
      <SuccessInner />
    </Suspense>
  );
}

function SuccessInner() {
  const search = useSearchParams();
  const slug = search.get("package") || "";
  const pkg = getPackageBySlug(slug);

  useEffect(() => {
    if (!slug) return;
    try {
      const key = "safiran-purchases";
      const raw =
        localStorage.getItem(key) || localStorage.getItem("bayrami-purchases");
      const list: string[] = raw ? JSON.parse(raw) : [];
      if (!list.includes(slug)) {
        list.push(slug);
        localStorage.setItem(key, JSON.stringify(list));
        window.dispatchEvent(new Event("safiran-purchases-updated"));
      }
    } catch {}
  }, [slug]);

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="surface-card p-8 text-center space-y-5">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
          <CheckIcon size={24} />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">
            پرداخت با موفقیت انجام شد
          </h1>
          <p className="text-sm text-muted leading-7">
            {pkg
              ? `دوره «${pkg.title}» به کتابخانه کاربری شما اضافه شد و از همین لحظه در دسترس است.`
              : "سفارش شما ثبت و در بخش خریدهای من ذخیره شد."}
          </p>
        </div>

        {pkg ? (
          <div className="rounded-xl bg-surface-subtle p-4 text-sm flex items-center justify-between">
            <span className="text-muted">مبلغ ثبت‌شده</span>
            <span className="font-bold text-foreground tabular-nums">
              {formatToman(pkg.priceToman)}
            </span>
          </div>
        ) : null}

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/purchases"
            className="btn-primary w-full sm:w-auto inline-flex h-10 items-center justify-center px-5 rounded-lg text-sm font-semibold"
          >
            مشاهده خریدهای من
          </Link>
          {pkg ? (
            <Link
              href={`/packages/${pkg.slug}`}
              className="btn-secondary w-full sm:w-auto inline-flex h-10 items-center justify-center px-5 rounded-lg text-sm font-medium"
            >
              ورود به صفحه دوره
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
