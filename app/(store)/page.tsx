import { CategoryTiles } from "@/components/home/category-tiles";
import { Hero } from "@/components/home/hero";
import { ProductSection } from "@/components/home/product-section";
import { SecondaryBanner } from "@/components/home/secondary-banner";
import { TrustRow } from "@/components/home/trust-row";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryTiles />
      <ProductSection
        title="وصل حديثاً"
        sort="newest"
        href="/products?sort=newest"
      />
      <ProductSection
        title="الأكثر مبيعاً"
        sort="best"
        href="/products?sort=best"
      />
      <SecondaryBanner />
      <TrustRow />
    </>
  );
}
