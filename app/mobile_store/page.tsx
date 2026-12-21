import { MobileCategoryTiles } from "@/components/mobile/home/category-tiles";
import { MobileHero } from "@/components/mobile/home/hero";
import { MobileProductSection } from "@/components/mobile/home/product-section";
import { MobileSecondaryBanner } from "@/components/mobile/home/secondary-banner";
import { MobileTrustRow } from "@/components/mobile/home/trust-row";

export default function MobileHomePage() {
  return (
    <>
      <MobileHero />
      <MobileCategoryTiles />
      <MobileProductSection title="وصل حديثاً" sort="newest" href="/mobile_store/products?sort=newest" />
      <MobileProductSection title="الأكثر مبيعاً" sort="best" href="/mobile_store/products?sort=best" />
      <MobileSecondaryBanner />
      <MobileTrustRow />
    </>
  );
}
