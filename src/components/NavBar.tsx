"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./Icons";

const navLinks = [
  { href: "/", label: "خانه" },
  { href: "/categories", label: "دسته‌بندی‌ها" },
  { href: "/purchases", label: "خریدهای من" },
  { href: "/about", label: "درباره ما" },
  { href: "/faq", label: "سوالات متداول" },
  { href: "/contact", label: "تماس" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [purchaseCount, setPurchaseCount] = useState(0);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const syncPurchases = () => {
      try {
        const raw =
          localStorage.getItem("safiran-purchases") ||
          localStorage.getItem("bayrami-purchases");
        const list: string[] = raw ? JSON.parse(raw) : [];
        setPurchaseCount(Array.isArray(list) ? list.length : 0);
      } catch {
        setPurchaseCount(0);
      }
    };
    syncPurchases();
    window.addEventListener("storage", syncPurchases);
    window.addEventListener("safiran-purchases-updated", syncPurchases);
    return () => {
      window.removeEventListener("storage", syncPurchases);
      window.removeEventListener("safiran-purchases-updated", syncPurchases);
    };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="relative h-9 w-9 rounded-lg border border-border bg-surface p-1 flex items-center justify-center">
            <Image
              src="/faraja-TarhPro.ir.png"
              width={28}
              height={28}
              alt="نشان سفیران مهارت"
              className="object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <div className="text-[15px] font-bold tracking-tight text-foreground">
              سفیران مهارت
            </div>
            <div className="text-[11px] text-muted">سامانه آموزش ویدیویی</div>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                  active
                    ? "text-foreground font-semibold bg-surface-subtle"
                    : "text-muted hover:text-foreground hover:bg-surface-subtle/60"
                }`}
              >
                <span>{link.label}</span>
                {link.href === "/purchases" && purchaseCount > 0 ? (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-[11px] font-medium px-1.5 tabular-nums">
                    {purchaseCount.toLocaleString("fa-IR")}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/login"
            className="btn-primary inline-flex h-9 items-center justify-center rounded-lg px-4 text-sm font-medium"
          >
            ورود به حساب
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground cursor-pointer"
            aria-label={open ? "بستن منو" : "باز کردن منو"}
          >
            {open ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden border-t border-border bg-surface overflow-hidden"
          >
            <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1 text-sm">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors ${
                      active
                        ? "bg-surface-subtle text-foreground font-semibold"
                        : "text-muted hover:text-foreground hover:bg-surface-subtle/60"
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.href === "/purchases" && purchaseCount > 0 ? (
                      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-[11px] px-1.5 tabular-nums">
                        {purchaseCount.toLocaleString("fa-IR")}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-border">
                <Link
                  href="/login"
                  className="btn-primary flex w-full h-10 items-center justify-center rounded-lg text-sm font-medium"
                >
                  ورود به حساب کاربری
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
