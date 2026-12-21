import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function MobileSecondaryBanner() {
  return (
    <section className="relative h-[380px] w-full overflow-hidden bg-ink md:h-[460px]">
      <Image
        src="/mobile/hero/hero-02.jpg"
        alt="موبايلات مستعملة بحالة مفحوصة"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/60 via-black/20 to-transparent" aria-hidden />
      <div className="container-store relative flex h-full items-end pb-10 md:pb-12">
        <div className="max-w-xl text-white">
          <h2 className="type-h1 md:text-[40px]">مستعمل… بس بحالة ممتازة</h2>
          <p className="mt-2 max-w-sm text-sm text-white/80">
            أجهزة مفحوصة وواضحة الحالة والمواصفات، بأسعار تناسب كل ميزانية.
          </p>
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="mt-5 bg-canvas hover:bg-cloud"
          >
            <Link href="/mobile_store/products?condition=used">شوف المستعمل</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
