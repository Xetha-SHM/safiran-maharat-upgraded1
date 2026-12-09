"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import PackageCard from "../../components/PackageCard";
import { getPackageBySlug, type Package } from "../../lib/data";
import { BookOpenIcon } from "../../components/Icons";

export default function PurchasesPage() {
  const [items, setItems] = useState<Package[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw =
        localStorage.getItem("safiran-purchases") ||
        localStorage.getItem("bayrami-purchases");
      const slugs: string[] = raw ? JSON.parse(raw) : [];
      const pkgs = slugs
        .map((s) => getPackageBySlug(s))
        .filter(Boolean) as Package[];
      setItems(pkgs);
    } catch {}
    setLoaded(true);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="mb-8 pb-6 border-b border-border flex items-end justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-accent mb-1">
            کتابخانه من
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            دوره‌های خریداری‌شده
          </h1>
        </div>
        {loaded && items.length > 0 ? (
          <span className="text-xs text-muted bg-surface-subtle px-3 py-1.5 rounded-lg tabular-nums">
            {items.length.toLocaleString("fa-IR")} دوره فعال
          </span>
        ) : null}
      </div>

      {!loaded ? (
        <div className="text-sm text-muted py-10">در حال بارگذاری...</div>
      ) : items.length === 0 ? (
        <div className="surface-card p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-subtle text-muted">
            <BookOpenIcon size={22} />
          </div>
          <h2 className="text-lg font-bold text-foreground">
            هنوز دوره‌ای تهیه نکرده‌اید
          </h2>
          <p className="text-sm text-muted leading-7">
            پس از خرید هر دوره آموزشی، تمامی جلسات آن به صورت دائمی در این بخش
            در دسترس شما خواهد بود.
          </p>
          <Link
            href="/#courses"
            className="btn-primary inline-flex h-10 items-center px-5 rounded-lg text-sm font-medium"
          >
            مشاهده فهرست دوره‌ها
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p, idx) => (
            <PackageCard key={p.id} pkg={p} delay={idx * 0.05} />
          ))}
        </div>
      )}
    </div>
  );
}
