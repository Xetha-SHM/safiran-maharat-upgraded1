import Link from "next/link";
import Image from "next/image";
import { formatDuration, formatToman, type Package } from "../lib/data";
import RatingStars from "./RatingStars";
import MotionCard from "./anim/MotionCard";
import { BookOpenIcon, ClockIcon } from "./Icons";

export default function PackageCard({
  pkg,
  delay = 0,
}: {
  pkg: Package;
  delay?: number;
}) {
  return (
    <MotionCard delay={delay} className="h-full">
      <Link
        href={`/packages/${pkg.slug}`}
        className="group surface-card surface-card-interactive flex flex-col h-full overflow-hidden"
      >
        <div className="relative w-full aspect-[16/10] bg-surface-subtle overflow-hidden border-b border-border">
          {pkg.thumbnail ? (
            <Image
              src={pkg.thumbnail}
              alt={pkg.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : null}
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <span className="rounded-md bg-surface/90 backdrop-blur-sm border border-border px-2.5 py-1 text-[11px] font-medium text-foreground">
              {pkg.categoryTitle}
            </span>
            <span className="rounded-md bg-surface/90 backdrop-blur-sm border border-border px-2 py-1 text-[11px] text-muted">
              {pkg.level}
            </span>
          </div>
        </div>

        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-base font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
            {pkg.title}
          </h3>
          <p className="text-sm text-muted mt-2 line-clamp-2 leading-6">
            {pkg.description}
          </p>

          <div className="mt-4 flex items-center gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <BookOpenIcon size={14} />
              {pkg.lessonsCount.toLocaleString("fa-IR")} جلسه
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <ClockIcon size={14} />
              {formatDuration(pkg.totalMinutes)}
            </span>
          </div>

          <div className="mt-auto pt-4 border-t border-border flex items-center justify-between gap-2">
            <div>
              <div className="text-xs text-muted">{pkg.teacherName}</div>
              <div className="mt-1">
                <RatingStars
                  value={pkg.ratingAverage}
                  count={pkg.ratingCount}
                  size={13}
                />
              </div>
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-foreground tabular-nums">
                {formatToman(pkg.priceToman)}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </MotionCard>
  );
}
