import Link from "next/link";
import Image from "next/image";
import RatingStars from "../../../components/RatingStars";
import Reviews from "../../../components/Reviews";
import {
  PackagePurchaseButton,
  VideoPreviewPlayer,
} from "../../../components/PackageDetailClient";
import {
  BookOpenIcon,
  CheckIcon,
  ClockIcon,
  LockIcon,
  PlayIcon,
  UserIcon,
} from "../../../components/Icons";
import {
  formatDuration,
  formatToman,
  getPackageBySlug,
} from "../../../lib/data";

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          دوره مورد نظر یافت نشد
        </h1>
        <p className="text-sm text-muted mb-6">
          این دوره ممکن است حذف شده باشد یا نشانی آن تغییر کرده باشد.
        </p>
        <Link
          href="/"
          className="btn-primary inline-flex h-10 items-center px-5 rounded-lg text-sm font-medium"
        >
          بازگشت به صفحه اصلی
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-muted mb-6 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-foreground">
          خانه
        </Link>
        <span>/</span>
        <Link
          href={`/categories/${pkg.categorySlug}`}
          className="hover:text-foreground"
        >
          {pkg.categoryTitle}
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">{pkg.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Main Column */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Link
                href={`/categories/${pkg.categorySlug}`}
                className="rounded-md bg-accent-soft text-accent px-2.5 py-1 font-semibold"
              >
                {pkg.categoryTitle}
              </Link>
              <span className="rounded-md bg-surface-subtle text-muted px-2.5 py-1">
                سطح: {pkg.level}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground leading-snug">
              {pkg.title}
            </h1>
            <p className="text-base text-muted leading-8">{pkg.description}</p>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-muted">
              <Link
                href={`/teachers/${pkg.teacherSlug}`}
                className="inline-flex items-center gap-2 text-foreground hover:text-accent transition-colors font-medium"
              >
                <UserIcon size={16} />
                <span>{pkg.teacherName}</span>
              </Link>
              <RatingStars
                value={pkg.ratingAverage}
                count={pkg.ratingCount}
                showValue
                size={15}
              />
            </div>
          </div>

          {/* Learning Outcomes */}
          <section className="surface-card p-6">
            <h2 className="text-base font-bold text-foreground mb-4">
              آنچه در این دوره می‌آموزید
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {pkg.outcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-foreground/90 leading-6"
                >
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <CheckIcon size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Syllabus */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">
                سرفصل جلسات دوره
              </h2>
              <span className="text-xs text-muted tabular-nums">
                {pkg.lessonsCount.toLocaleString("fa-IR")} جلسه •{" "}
                {formatDuration(pkg.totalMinutes)}
              </span>
            </div>
            <ul className="surface-card divide-y divide-border overflow-hidden">
              {pkg.lessons.map((lesson, idx) => (
                <li
                  key={lesson.id}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-surface-subtle/40 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-subtle text-xs font-semibold text-muted tabular-nums">
                      {(idx + 1).toLocaleString("fa-IR")}
                    </span>
                    <span className="text-sm font-medium text-foreground truncate">
                      {lesson.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {lesson.isPreview ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-accent-soft text-accent px-2 py-0.5 text-[11px] font-medium">
                        <PlayIcon size={11} />
                        پیش‌نمایش
                      </span>
                    ) : (
                      <LockIcon size={14} className="text-muted/60" />
                    )}
                    <span className="text-xs text-muted tabular-nums w-16 text-left">
                      {lesson.durationMinutes.toLocaleString("fa-IR")} دقیقه
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Reviews */}
          <Reviews
            packageSlug={pkg.slug}
            initialReviews={pkg.initialReviews}
          />
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <div className="surface-card p-5 space-y-5">
            {pkg.previewVideoUrl ? (
              <VideoPreviewPlayer
                src={pkg.previewVideoUrl}
                durationSeconds={20}
              />
            ) : pkg.thumbnail ? (
              <div className="relative aspect-video rounded-xl overflow-hidden border border-border">
                <Image
                  src={pkg.thumbnail}
                  alt={pkg.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="flex items-baseline justify-between pt-2 border-t border-border">
              <span className="text-sm text-muted">شهریه دوره</span>
              <span className="text-2xl font-extrabold text-foreground tabular-nums">
                {formatToman(pkg.priceToman)}
              </span>
            </div>

            <PackagePurchaseButton slug={pkg.slug} />

            <dl className="pt-4 border-t border-border space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-muted inline-flex items-center gap-2">
                  <BookOpenIcon size={15} />
                  تعداد جلسات
                </dt>
                <dd className="font-medium text-foreground tabular-nums">
                  {pkg.lessonsCount.toLocaleString("fa-IR")} درس
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted inline-flex items-center gap-2">
                  <ClockIcon size={15} />
                  مدت آموزش
                </dt>
                <dd className="font-medium text-foreground tabular-nums">
                  {formatDuration(pkg.totalMinutes)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted inline-flex items-center gap-2">
                  <UserIcon size={15} />
                  مدرس دوره
                </dt>
                <dd>
                  <Link
                    href={`/teachers/${pkg.teacherSlug}`}
                    className="font-medium text-accent hover:underline underline-offset-4"
                  >
                    {pkg.teacherName}
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
