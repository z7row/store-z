import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsBrowser } from "@/components/products-browser";
import { ProductsPageSkeleton } from "@/components/skeletons";

export const metadata: Metadata = {
  title: "كل المنتجات",
  description:
    "سنيكرز وتيشيرتات وملابس علوية. فلتر حسب القسم والمقاس والسعر والماركة.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsPageSkeleton />}>
      <ProductsBrowser />
    </Suspense>
  );
}
