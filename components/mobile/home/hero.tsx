import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function MobileHero() {
  return (
    <section className="relative h-[62vh] min-h-[430px] max-h-[700px] w-full overflow-hidden bg-ink">
      <Image
        src="/mobile/hero/hero-night.jpg"
        alt="موبايلات وسماعات وساعات بأحدث الموديلات"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-canvas/90 via-canvas/35 to-transparent" aria-hidden />
      <div className="container-store relative flex h-full items-end pb-10 md:pb-16">
        <div className="max-w-2xl text-ink">
          <h1 className="type-display">موبايلك،<br />على مزاجك</h1>
          <p className="mt-3 max-w-md text-sm text-ink/80 md:text-base">جديد ومستعمل بحالة مفحوصة، سماعات وساعات، وشحن لكل المحافظات.</p>
          <Button asChild variant="secondary" size="sm" className="mt-6 bg-canvas hover:bg-cloud md:mt-8"><Link href="/mobile_store/products?sort=newest">تسوق الجديد</Link></Button>
        </div>
      </div>
    </section>
  );
}
