"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  max = 99,
  min = 1,
  size = "md",
  label = "الكمية",
}: {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  min?: number;
  size?: "sm" | "md";
  label?: string;
}) {
  const buttonClass =
    "flex items-center justify-center text-ink transition-colors hover:bg-cloud disabled:opacity-30 disabled:hover:bg-transparent";
  const dimension = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-hairline",
        size === "sm" ? "h-8" : "h-10",
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={cn(buttonClass, dimension, "rounded-full")}
        aria-label="زيادة الكمية"
      >
        <Plus className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} strokeWidth={1.75} />
      </button>
      <span
        className={cn(
          "tnum min-w-7 text-center text-sm font-medium text-ink",
          size === "sm" ? "text-xs" : "text-sm",
        )}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={cn(buttonClass, dimension, "rounded-full")}
        aria-label="تقليل الكمية"
      >
        <Minus className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} strokeWidth={1.75} />
      </button>
    </div>
  );
}
