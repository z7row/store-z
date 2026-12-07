import Link from "next/link";
import { CATEGORY_LABELS, type Product } from "@/lib/types";
import { formatEGP } from "@/lib/utils";
import { ProductImage } from "./product-image";

export function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 3;
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block outline-none"
      aria-label={`${product.name} — ${formatEGP(product.price)}`}
    >
      <div className="relative overflow-hidden bg-cloud">
        <ProductImage
          src={product.images[0]}
          alt={product.name}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
          className={soldOut ? "opacity-60" : undefined}
        />
        <div className="absolute start-3 top-3 flex flex-col items-start gap-1.5">
          {soldOut ? (
            <span className="rounded-full bg-canvas px-3 py-1 text-[11px] font-medium text-ink">
              نفدت الكمية
            </span>
          ) : (
            <>
              {discount > 0 && (
                <span className="rounded-full bg-canvas px-3 py-1 text-[11px] font-medium text-sale">
                  خصم {discount}%
                </span>
              )}
              {lowStock && (
                <span className="rounded-full bg-canvas px-3 py-1 text-[11px] font-medium text-ink">
                  باقي {product.stock} قطع
                </span>
              )}
            </>
          )}
        </div>
      </div>

      <div className="pt-3">
        <h3 className="line-clamp-1 text-[15px] font-medium text-ink group-hover:underline group-hover:underline-offset-4">
          {product.name}
        </h3>
        <p className="mt-0.5 text-xs text-mute">
          {CATEGORY_LABELS[product.category]} · {product.brand}
        </p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="tnum text-[15px] font-medium text-ink">
            {formatEGP(product.price)}
          </span>
          {product.oldPrice && (
            <span className="tnum text-[13px] text-stone line-through">
              {formatEGP(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
