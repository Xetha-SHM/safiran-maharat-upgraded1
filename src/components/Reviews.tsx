"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { InitialReview } from "../lib/data";
import RatingStars from "./RatingStars";

export type Review = {
  id: string;
  user: string;
  rating: number;
  comment: string;
  dateLabel: string;
};

export default function Reviews({
  packageSlug,
  initialReviews = [],
}: {
  packageSlug: string;
  initialReviews?: InitialReview[];
}) {
  const storageKey = `safiran-reviews:${packageSlug}`;
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const raw =
        localStorage.getItem(storageKey) ||
        localStorage.getItem(`bayrami-reviews:${packageSlug}`);
      if (raw) {
        const parsed = JSON.parse(raw) as Review[];
        if (Array.isArray(parsed)) setUserReviews(parsed);
      }
    } catch {}
  }, [storageKey, packageSlug]);

  const allReviews = useMemo(
    () => [...userReviews, ...initialReviews],
    [userReviews, initialReviews]
  );

  const average = useMemo(() => {
    if (allReviews.length === 0) return 0;
    return allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;
  }, [allReviews]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    const next: Review = {
      id: `u-${Date.now()}`,
      user: name.trim(),
      rating,
      comment: comment.trim(),
      dateLabel: "هم‌اکنون",
    };
    const updated = [next, ...userReviews];
    setUserReviews(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {}
    setName("");
    setComment("");
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <section className="pt-8 border-t border-border">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-lg font-bold text-foreground">دیدگاه فراگیران</h2>
          <p className="text-xs text-muted mt-1">
            تجربه دانش‌پذیرانی که این دوره را مشاهده کرده‌اند
          </p>
        </div>
        {allReviews.length > 0 ? (
          <div className="flex items-center gap-2 surface-card px-3.5 py-2">
            <RatingStars
              value={average}
              count={allReviews.length}
              showValue
              size={14}
            />
          </div>
        ) : null}
      </div>

      <ul className="space-y-3">
        <AnimatePresence initial={false}>
          {allReviews.map((r) => (
            <motion.li
              key={r.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="surface-card p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface-subtle text-xs font-bold text-foreground">
                    {r.user.slice(0, 1)}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {r.user}
                    </div>
                    <div className="text-[11px] text-muted">{r.dateLabel}</div>
                  </div>
                </div>
                <RatingStars value={r.rating} size={13} />
              </div>
              <p className="text-sm text-muted mt-3 leading-7 whitespace-pre-line">
                {r.comment}
              </p>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <form onSubmit={handleSubmit} className="mt-6 surface-card p-5 space-y-4">
        <div className="text-sm font-semibold text-foreground">
          ثبت دیدگاه جدید
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-muted mb-1.5">نام شما</label>
            <input
              required
              className="input-field w-full h-10 px-3 text-sm"
              placeholder="مثلاً: علی محمدی"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1.5">امتیاز شما</label>
            <div className="flex items-center gap-1.5 h-10">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`h-9 px-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                    rating >= star
                      ? "border-amber-500/50 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                      : "border-border bg-surface text-muted"
                  }`}
                >
                  {star.toLocaleString("fa-IR")} ★
                </button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <label className="block text-xs text-muted mb-1.5">متن دیدگاه</label>
          <textarea
            required
            className="input-field w-full p-3 text-sm leading-6"
            rows={3}
            placeholder="نقاط قوت یا تجربه خود از این دوره را بنویسید..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <button
            type="submit"
            className="btn-primary h-10 px-5 rounded-lg text-sm font-medium cursor-pointer"
          >
            ارسال دیدگاه
          </button>
          {submitted ? (
            <span className="text-xs font-medium text-accent">
              دیدگاه شما با موفقیت ثبت شد.
            </span>
          ) : null}
        </div>
      </form>
    </section>
  );
}
