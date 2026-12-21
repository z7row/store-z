"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // ignore storage failures
    }
  }

  const label = theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن";

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-cloud",
        className,
      )}
      aria-label={label}
      title={label}
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" strokeWidth={1.75} />
      ) : (
        <Moon className="h-5 w-5" strokeWidth={1.75} />
      )}
    </button>
  );
}
