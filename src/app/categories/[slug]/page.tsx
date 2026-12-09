import Link from "next/link";
import PackageCard from "../../../components/PackageCard";
import { getCategoryBySlug, getPackagesByCategory } from "../../../lib/data";

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          دسته‌بندی مورد نظر یافت نشد
        </h1>
        <p className="text-sm text-muted mb-6">
          ممکن است آدرس واردشده اشتباه باشد یا این دسته‌بندی منتقل شده باشد.
        </p>
        <Link
          href="/categories"
          className="btn-primary inline-flex h-10 items-center px-5 rounded-lg text-sm font-medium"
        >
          بازگشت به دسته‌بندی‌ها
        </Link>
      </div>
    );
  }

  const list = getPackagesByCategory(category.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <nav className="text-xs text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-foreground">
          خانه
        </Link>
        <span>/</span>
        <Link href="/categories" className="hover:text-foreground">
          دسته‌بندی‌ها
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">{category.title}</span>
      </nav>

      <div className="pb-8 mb-8 border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-accent">{category.indexLabel}</span>
          <h1 className="text-3xl font-bold text-foreground mt-1">
            دوره‌های {category.title}
          </h1>
          <p className="text-sm text-muted mt-2 max-w-xl leading-7">
            {category.description}
          </p>
        </div>
        <div className="text-xs text-muted bg-surface-subtle px-3 py-1.5 rounded-lg tabular-nums self-start sm:self-auto">
          {list.length.toLocaleString("fa-IR")} دوره فعال
        </div>
      </div>

      {list.length === 0 ? (
        <div className="surface-card p-10 text-center text-sm text-muted">
          فعلاً پکیجی در این دسته‌بندی ثبت نشده است.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p, idx) => (
            <PackageCard key={p.id} pkg={p} delay={idx * 0.05} />
          ))}
        </div>
      )}
    </div>
  );
}
