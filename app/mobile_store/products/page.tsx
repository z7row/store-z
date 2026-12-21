import { Suspense } from "react";
import type { Metadata } from "next";
import { MobileProductsBrowser } from "@/components/mobile/products-browser";

export const metadata: Metadata = {
  title: "كل المنتجات",
  description: "موبايلات جديدة ومستعملة، سماعات وساعات. فلتر حسب القسم والحالة والماركة والسعر.",
};

export default function MobileProductsPage() {
  return (
    <Suspense fallback={<div className="container-store py-10"><div className="h-8 w-48 animate-pulse bg-cloud" /></div>}>
      <MobileProductsBrowser />
    </Suspense>
  );
}
