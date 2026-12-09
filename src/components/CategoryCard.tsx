import Link from "next/link";
import { getPackagesByCategory, type Category } from "../lib/data";
import MotionCard from "./anim/MotionCard";
import { ArrowLeftIcon } from "./Icons";

export default function CategoryCard({
  category,
  delay = 0,
}: {
  category: Category;
  delay?: number;
}) {
  const count = getPackagesByCategory(category.slug).length;

  return (
    <MotionCard delay={delay}>
      <Link
        href={`/categories/${category.slug}`}
        className="group surface-card surface-card-interactive flex flex-col justify-between p-6 h-full"
      >
        <div>
          <div className="flex items-center justify-between mb-5">
            <span className="font-mono text-xs text-muted tracking-wider">
              {category.indexLabel}
            </span>
            <span className="text-xs text-muted bg-surface-subtle px-2.5 py-1 rounded-md tabular-nums">
              {count.toLocaleString("fa-IR")} دوره
            </span>
          </div>
          <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
            {category.title}
          </h3>
          <p className="text-sm text-muted mt-2 leading-6">
            {category.description}
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs font-medium text-foreground">
          <span>مشاهده دوره‌های {category.title}</span>
          <ArrowLeftIcon
            size={15}
            className="text-muted group-hover:text-accent group-hover:-translate-x-1 transition-all"
          />
        </div>
      </Link>
    </MotionCard>
  );
}
