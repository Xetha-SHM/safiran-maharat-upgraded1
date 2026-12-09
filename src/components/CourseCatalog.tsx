"use client";
import { useMemo, useState } from "react";
import type { Category, Package } from "../lib/data";
import PackageCard from "./PackageCard";
import { SearchIcon } from "./Icons";

export default function CourseCatalog({
  packages,
  categories,
}: {
  packages: Package[];
  categories: Category[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return packages.filter((pkg) => {
      const matchCat =
        selectedCategory === "all" || pkg.categorySlug === selectedCategory;
      const matchQuery =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.description.toLowerCase().includes(q) ||
        pkg.categoryTitle.toLowerCase().includes(q) ||
        pkg.teacherName.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [packages, selectedCategory, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`h-9 px-4 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-foreground text-background"
                : "bg-surface border border-border text-muted hover:text-foreground"
            }`}
          >
            همه دوره‌ها
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`h-9 px-4 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? "bg-foreground text-background"
                  : "bg-surface border border-border text-muted hover:text-foreground"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <SearchIcon
            size={16}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در عنوان یا مبحث..."
            className="input-field w-full h-10 pr-10 pl-3.5 text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card p-10 text-center">
          <p className="text-sm text-muted">
            دوره‌ای مطابق با جستجوی شما پیدا نشد.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
            }}
            className="btn-secondary mt-4 h-9 px-4 rounded-lg text-sm cursor-pointer"
          >
            نمایش همه دوره‌ها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg, idx) => (
            <PackageCard key={pkg.id} pkg={pkg} delay={idx * 0.04} />
          ))}
        </div>
      )}
    </div>
  );
}
