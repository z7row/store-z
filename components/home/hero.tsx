import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative h-[62vh] min-h-[430px] max-h-[700px] w-full overflow-hidden bg-ink">
      <Image
        src="/products/hero-01.jpg"
        alt="موديل بيلبس سنيكرز وهودي من تشكيلة Store x"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-canvas/90 via-canvas/35 to-transparent" aria-hidden />
      <div className="container-store relative flex h-full items-end pb-10 md:pb-16">
        <div className="max-w-2xl text-ink">
          <h1 className="type-display">
            كل شارع
            <br />
            له ستايله
          </h1>
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="mt-6 bg-canvas hover:bg-cloud md:mt-8"
          >
            <Link href="/products?sort=newest">تسوق الجديد</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
