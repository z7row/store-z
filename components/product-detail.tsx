"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  MessageCircle,
  PackageX,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { CATEGORY_LABELS } from "@/lib/types";
import {
  cn,
  formatEGP,
  productWhatsAppMessage,
  waLink,
} from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/product-image";
import { ProductCard } from "@/components/product-card";
import { QuantityStepper } from "@/components/quantity-stepper";
import { SizeGuide } from "@/components/size-guide";
import { EmptyState } from "@/components/empty-state";
import { SectionHeading } from "@/components/section-heading";
import { SkeletonProductDetail } from "@/components/skeletons";

export function ProductDetail({ id }: { id: string }) {
  const products = useStore((state) => state.products);
  const addToCart = useStore((state) => state.addToCart);
  const hydrated = useStore((state) => state.hydrated);

  const product = products.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState("");

  useEffect(() => {
    setActiveImage(0);
    setSize("");
    setColor(product?.colors[0]?.name ?? "");
    setQuantity(1);
    setSizeError("");
  }, [id, product?.colors]);

  const related = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (p) => p.category === product.category && p.id !== product.id,
    );
    const others = products.filter(
      (p) => p.category !== product.category && p.id !== product.id,
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [products, product]);

  if (!product) {
    if (!hydrated) return <SkeletonProductDetail />;
    return (
      <div className="container-store py-10">
        <EmptyState
          icon={PackageX}
          title="المنتج مش موجود"
          description="يمكن المنتج اتشال أو اللينك غلط. بص على باقي التشكيلة."
          action={
            <Button asChild>
              <Link href="/products">كل المنتجات</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const soldOut = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 3;
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;
  const colorName = color || product.colors[0]?.name || "";
  const waMessage = productWhatsAppMessage(
    product.name,
    product.price,
    size || "مش متحدد",
    colorName,
    quantity,
  );

  function handleAddToCart() {
    if (!size) {
      setSizeError("اختار المقاس الأول");
      document.getElementById("size-picker")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }
    setSizeError("");
    addToCart(product!.id, size, colorName, quantity);
    toast.success("اتضاف للسلة", {
      description: `${product!.name} — مقاس ${size}`,
    });
  }

  return (
    <div className="container-store py-5 md:py-8">
      <nav aria-label="مسار التنقل" className="mb-4 text-xs text-mute">
        <Link href="/" className="hover:text-ink">
          الرئيسية
        </Link>
        <span className="mx-1.5">/</span>
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-ink"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <ProductImage
            src={product.images[activeImage] ?? product.images[0]}
            alt={`${product.name} — صورة ${activeImage + 1}`}
            sizes="(min-width: 1024px) 55vw, 100vw"
            fit="contain"
            priority
          />

          {product.images.length > 1 && (
            <div className="mt-2 flex gap-2">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`صورة ${index + 1} من ${product.name}`}
                  aria-current={activeImage === index}
                  className={cn(
                    "w-20 shrink-0 overflow-hidden border-2 bg-cloud transition-colors",
                    activeImage === index
                      ? "border-ink"
                      : "border-transparent hover:border-hairline",
                  )}
                >
                  <ProductImage
                    src={image}
                    alt=""
                    sizes="80px"
                    fit="contain"
                    className="aspect-square"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-20 lg:self-start">
          <p className="text-xs font-medium tracking-[0.18em] text-mute">
            {product.brand}
          </p>
          <h1 className="type-h1 mt-2 text-[26px] md:text-[32px]">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <span className="tnum text-xl font-medium text-ink">
              {formatEGP(product.price)}
            </span>
            {product.oldPrice && (
              <>
                <span className="tnum text-base text-sale line-through">
                  {formatEGP(product.oldPrice)}
                </span>
                <span className="rounded-full bg-cloud px-2.5 py-1 text-[11px] font-medium text-sale">
                  وفّر {discount}%
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-mute">السعر شامل الضريبة</p>

          <div className="mt-4 flex items-center gap-2">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                soldOut
                  ? "bg-sale"
                  : lowStock
                    ? "bg-sale"
                    : "bg-success",
              )}
              aria-hidden
            />
            <span
              className={cn(
                "text-sm font-medium",
                soldOut || lowStock ? "text-sale" : "text-success",
              )}
            >
              {soldOut
                ? "نفدت الكمية"
                : lowStock
                  ? `باقي ${product.stock} قطع بس`
                  : "متوفر في المخزن"}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-mute">
            {product.description}
          </p>

          <div className="mt-6" id="size-picker">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink">
                المقاس
                {size && <span className="text-mute"> — {size}</span>}
              </p>
              <SizeGuide category={product.category} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="اختيار المقاس">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setSize(option);
                    setSizeError("");
                  }}
                  aria-pressed={size === option}
                  className={cn(
                    "tnum h-10 min-w-12 rounded-full border px-3 text-sm font-medium transition-colors",
                    size === option
                      ? "border-ink bg-ink text-canvas"
                      : "border-hairline bg-canvas text-ink hover:border-ink",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            {sizeError && (
              <p className="mt-2 text-xs font-medium text-sale" role="alert">
                {sizeError}
              </p>
            )}
          </div>

          <div className="mt-5">
            <p className="text-sm font-medium text-ink">
              اللون
              {colorName && <span className="text-mute"> — {colorName}</span>}
            </p>
            <div className="mt-3 flex flex-wrap gap-3" role="group" aria-label="اختيار اللون">
              {product.colors.map((option) => {
                const active = colorName === option.name;
                return (
                  <button
                    key={option.name}
                    type="button"
                    onClick={() => setColor(option.name)}
                    aria-pressed={active}
                    title={option.name}
                    aria-label={option.name}
                    className={cn(
                      "h-8 w-8 rounded-full border border-hairline transition-all",
                      active
                        ? "ring-2 ring-ink ring-offset-2"
                        : "hover:scale-105",
                    )}
                    style={{ backgroundColor: option.hex }}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <p className="text-sm font-medium text-ink">الكمية</p>
            <QuantityStepper
              value={quantity}
              onChange={setQuantity}
              max={Math.max(1, product.stock)}
            />
          </div>

          <div className="mt-6 space-y-2">
            <Button
              className="w-full"
              onClick={handleAddToCart}
              disabled={soldOut}
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              {soldOut ? "نفدت الكمية" : "أضف للسلة"}
            </Button>
            <Button asChild variant="outline" className="w-full">
              <a
                href={waLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                اطلب على واتساب
              </a>
            </Button>
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs text-mute">
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            شحن لكل المحافظات والدفع عند الاستلام متاح.
          </div>

          <div className="mt-6 border-t border-hairline-soft">
            <details className="group border-b border-hairline-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between py-6 text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                الشحن والتوصيل
                <Plus
                  className="h-4 w-4 transition-transform group-open:rotate-45"
                  strokeWidth={1.75}
                />
              </summary>
              <p className="pb-6 text-sm leading-relaxed text-mute">
                بنشحن لكل محافظات مصر خلال 2 لـ 5 أيام عمل. الشحن مجاني للطلبات
                فوق 3,000 ج.م. الدفع عند الاستلام متاح في كل المحافظات.
              </p>
            </details>
            <details className="group border-b border-hairline-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between py-6 text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                الاستبدال والاسترجاع
                <Plus
                  className="h-4 w-4 transition-transform group-open:rotate-45"
                  strokeWidth={1.75}
                />
              </summary>
              <p className="pb-6 text-sm leading-relaxed text-mute">
                استبدال أو استرجاع خلال 14 يوم من الاستلام، بشرط إن المنتج
                بحالته الأصلية والتاج مش متشال.{" "}
                <Link href="/returns" className="underline underline-offset-4 text-ink">
                  اقرأ السياسة كاملة
                </Link>
              </p>
            </details>
            <details className="group border-b border-hairline-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between py-6 text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                نصائح العناية
                <Plus
                  className="h-4 w-4 transition-transform group-open:rotate-45"
                  strokeWidth={1.75}
                />
              </summary>
              <p className="pb-6 text-sm leading-relaxed text-mute">
                غسيل على 30 درجة، بعيد عن المبيضات، وبعيد عن التجفيف في الشمس
                المباشرة عشان اللون يفضل زي ما هو.
              </p>
            </details>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12 border-t border-hairline-soft pt-8 md:mt-16">
          <SectionHeading
            title="ممكن يعجبك كمان"
            href={`/products?category=${product.category}`}
          />
          <div className="grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-4 md:gap-x-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
