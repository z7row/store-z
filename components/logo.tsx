import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Store x — الصفحة الرئيسية"
      className={cn(
        "inline-flex flex-col items-start leading-none",
        light ? "text-canvas" : "text-ink",
        className,
      )}
    >
      <span className="text-[26px] font-bold leading-none tracking-tight">
        Store x
      </span>
      <span className="mt-1 text-[9px] font-medium tracking-[0.35em] opacity-60">
        STORE X
      </span>
    </Link>
  );
}
