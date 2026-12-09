"use client";
import { useTheme } from "./ThemeProvider";
import { MoonIcon, SunIcon } from "./Icons";

export default function ThemeToggle() {
  const { theme, mounted, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground hover:bg-surface-subtle transition-colors cursor-pointer"
      aria-label={theme === "dark" ? "تغییر به حالت روشن" : "تغییر به حالت تیره"}
      title={theme === "dark" ? "حالت روشن" : "حالت تیره"}
    >
      {mounted ? (
        theme === "dark" ? (
          <SunIcon size={17} />
        ) : (
          <MoonIcon size={17} />
        )
      ) : (
        <MoonIcon size={17} className="opacity-0" />
      )}
    </button>
  );
}
