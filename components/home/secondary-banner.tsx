import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SecondaryBanner() {
  return (
    <section className="relative h-[380px] w-full overflow-hidden bg-ink md:h-[460px]">
      <Image
        src="/products/hero-02.jpg"
        alt="هودي شتوي من تشكيلة Store x"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/60 via-black/20 to-transparent" aria-hidden />
      <div className="container-store relative flex h-full items-end pb-10 md:pb-12">
        <div className="max-w-xl text-white">
          <h2 className="type-h1 md:text-[40px]">الشتا ليه لبس تاني</h2>
          <p className="mt-2 max-w-sm text-sm text-white/80">
            هوديز وملابس علوية بقطن تقيل، مخصوصة لجو مصر.
          </p>
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="mt-5 bg-canvas hover:bg-cloud"
          >
            <Link href="/products?category=tops">شوف الملابس العلوية</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
