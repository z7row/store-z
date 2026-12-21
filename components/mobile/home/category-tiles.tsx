import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const TILES = [
  { title: "آيفون", subtitle: "جديد ومستعمل", href: "/mobile_store/products?brand=Apple", image: "/mobile/iphones/iphone-16-pro-max.png" },
  { title: "اندرويد", subtitle: "كل الشركات", href: "/mobile_store/products?category=phones", image: "/mobile/android/samsung-galaxy-a55.png" },
  { title: "سماعات", subtitle: "من 3,200 ج.م", href: "/mobile_store/products?category=headphones", image: "/mobile/headphones/jbl-tune-760nc.png" },
  { title: "ساعات", subtitle: "من 2,200 ج.م", href: "/mobile_store/products?category=watches", image: "/mobile/watches/apple-watch-series-9.png" },
];

export function MobileCategoryTiles() {
  return (
    <section className="container-store py-10 md:py-12">
      <h2 className="type-h2 mb-5 md:mb-6 md:text-[32px]">تسوق حسب القسم</h2>
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0">
        {TILES.map((tile) => (
          <Link key={tile.href} href={tile.href} className="group relative block w-[68%] shrink-0 snap-start md:w-auto">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-cloud">
              <Image src={tile.image} alt={tile.title} fill sizes="(min-width: 768px) 25vw, 68vw" className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="flex items-center justify-between pt-3">
              <div><h3 className="text-lg font-medium text-ink">{tile.title}</h3><p className="text-xs text-mute">{tile.subtitle}</p></div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-canvas"><ArrowLeft className="h-4 w-4" strokeWidth={1.75} /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
