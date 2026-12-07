import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const TILES = [
  {
    title: "سنيكرز",
    subtitle: "من 890 ج.م",
    href: "/products?category=sneakers",
    image: "/products/category-sneakers.jpg",
    alt: "تشكيلة سنيكرز من Store x",
  },
  {
    title: "تيشيرتات",
    subtitle: "من 490 ج.م",
    href: "/products?category=tshirts",
    image: "/products/category-tshirts.jpg",
    alt: "تشكيلة تيشيرتات من Store x",
  },
  {
    title: "ملابس علوية",
    subtitle: "من 1,150 ج.م",
    href: "/products?category=tops",
    image: "/products/category-hoodies.jpg",
    alt: "تشكيلة هوديز وملابس علوية من Store x",
  },
];

export function CategoryTiles() {
  return (
    <section className="container-store py-10 md:py-12">
      <h2 className="type-h2 mb-5 md:mb-6 md:text-[32px]">تسوق حسب القسم</h2>
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0">
        {TILES.map((tile) => (
          <Link
            key={tile.href}
            href={tile.href}
            className="group relative block w-[78%] shrink-0 snap-start md:w-auto"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-cloud">
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                sizes="(min-width: 768px) 33vw, 78vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between pt-3">
              <div>
                <h3 className="text-lg font-medium text-ink">{tile.title}</h3>
                <p className="text-xs text-mute">{tile.subtitle}</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
