import Image from "next/image";
import Link from "next/link";
import PackageCard from "../../../components/PackageCard";
import { getTeacherBySlug, getPackagesByTeacher } from "../../../lib/data";

export default async function TeacherPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const teacher = getTeacherBySlug(slug);

  if (!teacher) {
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          مدرس مورد نظر یافت نشد
        </h1>
        <Link
          href="/"
          className="btn-primary inline-flex h-10 items-center px-5 rounded-lg text-sm font-medium mt-4"
        >
          بازگشت به خانه
        </Link>
      </div>
    );
  }

  const list = getPackagesByTeacher(teacher.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-12">
      <section className="surface-card p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-6">
        <div className="relative h-24 w-24 shrink-0 rounded-2xl overflow-hidden border border-border bg-surface-subtle">
          {teacher.avatar ? (
            <Image
              src={teacher.avatar}
              alt={teacher.name}
              fill
              className="object-cover"
            />
          ) : null}
        </div>
        <div className="space-y-2 flex-1">
          <div className="text-xs font-semibold text-accent">{teacher.role}</div>
          <h1 className="text-2xl font-bold text-foreground">{teacher.name}</h1>
          <p className="text-sm text-muted leading-7 max-w-2xl">{teacher.bio}</p>
          <div className="pt-3 flex flex-wrap items-center gap-6 text-xs text-muted">
            <span className="tabular-nums">
              سابقه تدریس:{" "}
              <strong className="text-foreground">
                {teacher.experienceYears.toLocaleString("fa-IR")} سال
              </strong>
            </span>
            <span className="tabular-nums">
              دانش‌پذیران:{" "}
              <strong className="text-foreground">
                {teacher.studentsCount.toLocaleString("fa-IR")}+ نفر
              </strong>
            </span>
            <span className="tabular-nums">
              دوره‌های منتشرشده:{" "}
              <strong className="text-foreground">
                {list.length.toLocaleString("fa-IR")} دوره
              </strong>
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-foreground mb-6">
          دوره‌های {teacher.name}
        </h2>
        {list.length === 0 ? (
          <p className="text-sm text-muted">فعلاً دوره‌ای ثبت نشده است.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((p, idx) => (
              <PackageCard key={p.id} pkg={p} delay={idx * 0.05} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
