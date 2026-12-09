import type { Metadata } from "next";
import CategoryCard from "../../components/CategoryCard";
import { categories } from "../../lib/data";

export const metadata: Metadata = {
  title: "دسته‌بندی دوره‌ها",
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="max-w-2xl mb-10">
        <div className="text-xs font-semibold text-accent mb-1.5">
          مرور بر اساس موضوع
        </div>
        <h1 className="text-3xl font-bold text-foreground">دسته‌بندی‌ها</h1>
        <p className="text-sm text-muted mt-2 leading-7">
          رشته یا درس مورد نظر خود را انتخاب کنید تا تمامی پکیج‌های آموزشی مرتبط
          را همراه با سرفصل و پیش‌نمایش مشاهده کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((c, idx) => (
          <CategoryCard key={c.id} category={c} delay={idx * 0.05} />
        ))}
      </div>
    </div>
  );
}
