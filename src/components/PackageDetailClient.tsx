"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckIcon, PlayIcon } from "./Icons";

export function VideoPreviewPlayer({
  src,
  durationSeconds = 20,
}: {
  src: string;
  durationSeconds?: number;
}) {
  const [limitReached, setLimitReached] = useState(false);

  return (
    <div className="space-y-2">
      <div className="relative rounded-xl overflow-hidden border border-border bg-black">
        <video
          src={src}
          className="w-full aspect-video"
          controls
          preload="metadata"
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            if (el.currentTime >= durationSeconds) {
              el.currentTime = durationSeconds;
              el.pause();
              setLimitReached(true);
            } else if (limitReached) {
              setLimitReached(false);
            }
          }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <PlayIcon size={13} />
          پیش‌نمایش رایگان ({durationSeconds.toLocaleString("fa-IR")} ثانیه اول)
        </span>
        {limitReached ? (
          <span className="text-accent font-medium">
            برای مشاهده کامل، دوره را تهیه کنید
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function PackagePurchaseButton({ slug }: { slug: string }) {
  const [owned, setOwned] = useState(false);

  useEffect(() => {
    try {
      const raw =
        localStorage.getItem("safiran-purchases") ||
        localStorage.getItem("bayrami-purchases");
      const list: string[] = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list) && list.includes(slug)) {
        setOwned(true);
      }
    } catch {}
  }, [slug]);

  if (owned) {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-center gap-2 rounded-lg bg-accent-soft text-accent py-2.5 px-4 text-sm font-semibold">
          <CheckIcon size={16} />
          <span>شما دانش‌پذیر این دوره هستید</span>
        </div>
        <Link
          href="/purchases"
          className="btn-secondary flex w-full h-10 items-center justify-center rounded-lg text-sm font-medium"
        >
          مشاهده در کتابخانه من
        </Link>
      </div>
    );
  }

  return (
    <Link
      href={`/checkout?package=${slug}`}
      className="btn-primary flex w-full h-11 items-center justify-center rounded-lg text-sm font-semibold"
    >
      خرید و دسترسی دائمی به دوره
    </Link>
  );
}
