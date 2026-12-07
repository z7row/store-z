"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";

export function ProductSection({
  title,
  sort,
  href,
  limit = 8,
}: {
  title: string;
  sort: "newest" | "best";
  href: string;
  limit?: number;
}) {
  const products = useStore((state) => state.products);

  const list = useMemo(() => {
    const sorted = [...products].sort((a, b) =>
      sort === "newest"
        ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        : b.sales - a.sales,
    );
    return sorted.slice(0, limit);
  }, [products, sort, limit]);

  return (
    <section className="container-store pb-10 md:pb-14">
      <SectionHeading title={title} href={href} />
      <div className="grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
