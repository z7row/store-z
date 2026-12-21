"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { storeHref } from "@/lib/client/store-config";
import { useBranding } from "./branding";

export function Logo({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const pathname = usePathname();
  const { store } = useBranding();
  const name = store?.name ?? "Store x";
  const sub = store?.client ?? "STORE X";
  const inMobileStore = pathname.startsWith("/mobile_store");
  const href = store ? storeHref(store) : inMobileStore ? "/mobile_store" : "/";

  return (
    <Link
      href={href}
      aria-label={`${name} — الصفحة الرئيسية`}
      className={cn(
        "inline-flex flex-col items-start leading-none",
        light ? "text-canvas" : "text-ink",
        className,
      )}
    >
      <span className="text-[26px] font-bold leading-none tracking-tight">
        {name}
      </span>
      <span className="mt-1 text-[9px] font-medium tracking-[0.35em] opacity-60">
        {sub}
      </span>
    </Link>
  );
}
