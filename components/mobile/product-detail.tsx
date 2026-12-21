"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MessageCircle, PackageX, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useMobileStore } from "@/lib/mobile/store";
import { CONDITION_LABELS, CATEGORY_LABELS } from "@/lib/mobile/types";
import { cn, formatEGP, waLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/product-image";
import { QuantityStepper } from "@/components/quantity-stepper";
import { EmptyState } from "@/components/empty-state";
import { MobileProductCard } from "./product-card";

export function MobileProductDetail({ id }: { id: string }) {
  const products = useMobileStore((state) => state.products);
  const addToCart = useMobileStore((state) => state.addToCart);
  const hydrated = useMobileStore((state) => state.hydrated);
  const product = products.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [spec, setSpec] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [specError, setSpecError] = useState("");

  useEffect(() => {
    setActiveImage(0);
    setSpec(product?.specs[0] ?? "");
    setColor(product?.colors[0]?.name ?? "");
    setQuantity(1);
    setSpecError("");
  }, [id, product?.specs, product?.colors]);

  const related = useMemo(() => {
    if (!product) return [];
    const same = products.filter((p) => p.category === product.category && p.id !== product.id);
    const others = products.filter((p) => p.category !== product.category && p.id !== product.id);
    return [...same, ...others].slice(0, 4);
  }, [products, product]);

  if (!product) {
    if (!hydrated) return <div className="container-store py-10"><div className="aspect-square animate-pulse bg-cloud" /></div>;
    return <div className="container-store py-10"><EmptyState icon={PackageX} title="المنتج مش موجود" description="يمكن المنتج اتشال أو اللينك غلط." action={<Button asChild><Link href="/mobile_store/products">كل المنتجات</Link></Button>} /></div>;
  }

  const soldOut = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 3;
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const colorName = color || product.colors[0]?.name || "";
  const waMessage = ["أهلاً، عايز أطلب:", `• ${product.name} — ${spec || product.specs[0]} — ${colorName} — عدد ${quantity}`, "", `الإجمالي: ${formatEGP(product.price * quantity)}`].join("\n");

  function handleAddToCart() {
    if (!spec) {
      setSpecError("اختار المواصفات الأول");
      document.getElementById("spec-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSpecError("");
    addToCart(product!.id, spec, colorName, quantity);
    toast.success("اتضاف للسلة", { description: `${product!.name} — ${spec}` });
  }

  return (
    <div className="container-store py-5 md:py-8">
      <nav aria-label="مسار التنقل" className="mb-4 text-xs text-mute">
        <Link href="/mobile_store" className="hover:text-ink">الرئيسية</Link><span className="mx-1.5">/</span>
        <Link href={`/mobile_store/products?category=${product.category}`} className="hover:text-ink">{CATEGORY_LABELS[product.category]}</Link><span className="mx-1.5">/</span><span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <ProductImage src={product.images[activeImage] ?? product.images[0]} alt={`${product.name} — صورة ${activeImage + 1}`} sizes="(min-width: 1024px) 50vw, 100vw" fit="contain" priority />
        </div>

        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-mute">
            <span>{product.brand}</span><span className="h-1 w-1 rounded-full bg-hairline" /><span>{CONDITION_LABELS[product.condition]}</span>
          </div>
          <h1 className="type-h1 mt-2 text-[26px] md:text-[32px]">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <span className="tnum text-xl font-medium text-ink">{formatEGP(product.price)}</span>
            {product.oldPrice && <><span className="tnum text-base text-sale line-through">{formatEGP(product.oldPrice)}</span><span className="rounded-full bg-cloud px-2.5 py-1 text-[11px] font-medium text-sale">وفّر {discount}%</span></>}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className={cn("h-2 w-2 rounded-full", soldOut || lowStock ? "bg-sale" : "bg-success")} aria-hidden />
            <span className={cn("text-sm font-medium", soldOut || lowStock ? "text-sale" : "text-success")}>{soldOut ? "نفدت الكمية" : lowStock ? `باقي ${product.stock} قطع بس` : "متوفر في المخزن"}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-mute">{product.description}</p>

          <div className="mt-6" id="spec-picker">
            <p className="text-sm font-medium text-ink">المواصفات{spec && <span className="text-mute"> — {spec}</span>}</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="اختيار المواصفات">
              {product.specs.map((option) => (
                <button key={option} type="button" onClick={() => { setSpec(option); setSpecError(""); }} aria-pressed={spec === option} className={cn("tnum h-10 min-w-14 rounded-full border px-3 text-sm font-medium transition-colors", spec === option ? "border-ink bg-ink text-canvas" : "border-hairline bg-canvas text-ink hover:border-ink")}>{option}</button>
              ))}
            </div>
            {specError && <p className="mt-2 text-xs font-medium text-sale" role="alert">{specError}</p>}
          </div>

          {product.colors.length > 1 && (
            <div className="mt-5">
              <p className="text-sm font-medium text-ink">اللون{colorName && <span className="text-mute"> — {colorName}</span>}</p>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="اختيار اللون">
                {product.colors.map((option) => (
                  <button key={option.name} type="button" onClick={() => setColor(option.name)} aria-pressed={colorName === option.name} className={cn("flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors", colorName === option.name ? "border-ink" : "border-hairline hover:border-ink")}>
                    <span className="h-4 w-4 rounded-full border border-hairline-soft" style={{ backgroundColor: option.hex }} aria-hidden />
                    {option.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityStepper value={quantity} max={Math.max(1, product.stock)} onChange={setQuantity} label={`كمية ${product.name}`} />
            <Button className="flex-1" onClick={handleAddToCart} disabled={soldOut}><ShoppingBag className="h-4 w-4" strokeWidth={1.75} /> أضف للسلة</Button>
          </div>
          <Button asChild variant="outline" className="mt-2 w-full"><a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" strokeWidth={1.75} /> اطلب على واتساب</a></Button>
          <p className="mt-3 text-[11px] text-mute">السعر شامل الضريبة · جديد أو مستعمل بحالة واضحة قبل الشراء.</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14 border-t border-hairline-soft pt-8">
          <h2 className="type-h2 mb-5">ممكن كمان يعجبك</h2>
          <div className="grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-4 md:gap-x-4">{related.map((item) => <MobileProductCard key={item.id} product={item} />)}</div>
        </section>
      )}
    </div>
  );
}
