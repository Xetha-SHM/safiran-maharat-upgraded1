import { useId } from "react";

type Props = {
  value: number;
  count?: number;
  size?: number;
  showValue?: boolean;
};

export default function RatingStars({
  value,
  count,
  size = 15,
  showValue = false,
}: Props) {
  const gradId = useId();
  const clamped = Math.max(0, Math.min(5, value));
  const fullStars = Math.floor(clamped);
  const halfStar = clamped - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`امتیاز ${clamped.toFixed(1)} از ۵`}
    >
      <div className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400" dir="ltr">
        {Array.from({ length: fullStars }).map((_, i) => (
          <StarIcon key={`f-${i}`} size={size} fill="currentColor" />
        ))}
        {halfStar ? <StarHalfIcon size={size} gradId={gradId} /> : null}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <StarIcon key={`e-${i}`} size={size} fill="none" />
        ))}
      </div>
      {showValue ? (
        <span className="text-xs font-semibold text-foreground tabular-nums mr-0.5">
          {clamped.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}
        </span>
      ) : null}
      {typeof count === "number" ? (
        <span className="text-xs text-muted tabular-nums">
          ({count.toLocaleString("fa-IR")})
        </span>
      ) : null}
    </div>
  );
}

function StarIcon({ size, fill }: { size: number; fill: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

function StarHalfIcon({ size, gradId }: { size: number; gradId: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="50%" stopColor="transparent" />
        </linearGradient>
      </defs>
      <path
        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}
