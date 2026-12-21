"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useMobileStore } from "@/lib/mobile/store";
import { MobileProductCard } from "../product-card";

type SortKey = "newest" | "best" | "price-asc" | "price-desc";

function getSorted(products: ReturnType<typeof useMobileStore.getState>["products"], sort: SortKey) {
  const list = [...products];
  if (sort === "best") return list.sort((a, b) => b.sales - a.sales);
  if (sort === "price-asc") return list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return list.sort((a, b) => b.price - a.price);
  return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function MobileProductSection({ title, sort, href }: { title: string; sort: SortKey; href: string }) {
  const products = useMobileStore((state) => state.products);
  const hydrated = useMobileStore((state) => state.hydrated);
  const items = getSorted(products, sort).slice(0, 4);
  if (!hydrated) return null;

  return (
    <section className="container-store py-8 md:py-10">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="type-h2 md:text-[32px]">{title}</h2>
        <Link href={href} className="flex items-center gap-1 text-sm text-mute hover:text-ink">عرض الكل <ArrowLeft className="h-4 w-4" strokeWidth={1.75} /></Link>
      </div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-4 md:gap-x-4">
        {items.map((product) => <MobileProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
