"use client";

import Link from "next/link";
import { MessageCircle, ShoppingBag, Trash2, X } from "lucide-react";
import { useMobileStore, cartLines, cartSubtotal, cartCount } from "@/lib/mobile/store";
import { FREE_SHIPPING_THRESHOLD, shippingFeeFor } from "@/lib/governorates";
import { formatEGP, waLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { QuantityStepper } from "@/components/quantity-stepper";
import { ProductImage } from "@/components/product-image";
import { EmptyState } from "@/components/empty-state";

export function MobileCartDrawer() {
  const cart = useMobileStore((state) => state.cart);
  const products = useMobileStore((state) => state.products);
  const cartOpen = useMobileStore((state) => state.cartOpen);
  const setCartOpen = useMobileStore((state) => state.setCartOpen);
  const updateQuantity = useMobileStore((state) => state.updateQuantity);
  const removeFromCart = useMobileStore((state) => state.removeFromCart);

  const lines = cartLines(cart, products);
  const count = cartCount(cart);
  const subtotal = cartSubtotal(cart, products);
  const shipping = subtotal > 0 ? shippingFeeFor(subtotal, "القاهرة") : 0;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const waMessage = [
    "أهلاً، عايز أطلب من متجر الموبايلات:",
    ...lines.map(({ item, product }) => `• ${product.name} — ${item.spec} — ${item.color} — عدد ${item.quantity} — ${formatEGP(product.price * item.quantity)}`),
    "",
    `الإجمالي: ${formatEGP(total)}`,
  ].join("\n");

  return (
    <Dialog open={cartOpen} onOpenChange={setCartOpen}>
      <DialogContent side="end" showClose={false} className="flex w-full max-w-md flex-col p-0">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-hairline-soft px-5">
          <DialogTitle className="text-base font-medium">السلة <span className="tnum text-mute">({count})</span></DialogTitle>
          <DialogClose className="flex h-10 w-10 items-center justify-center rounded-full bg-cloud text-ink hover:bg-hairline-soft" aria-label="إغلاق السلة"><X className="h-5 w-5" strokeWidth={1.75} /></DialogClose>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 items-center justify-center p-5">
            <EmptyState icon={ShoppingBag} title="السلة فاضية" description="بص على الموبايلات واختار اللي يعجبك." className="w-full rounded-none" action={<Button asChild onClick={() => setCartOpen(false)}><Link href="/mobile_store/products">ابدأ التسوق</Link></Button>} />
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              <div className="py-4">
                <p className="text-xs text-mute">{remaining > 0 ? `ضيف ${formatEGP(remaining)} كمان وتاخد شحن مجاني` : "شحن مجاني على الطلب ده"}</p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-cloud"><div className="h-full bg-ink transition-all duration-300" style={{ width: `${progress}%` }} /></div>
              </div>
              <ul className="divide-y divide-hairline-soft border-t border-hairline-soft">
                {lines.map(({ item, product }) => (
                  <li key={`${item.productId}-${item.spec}-${item.color}`} className="flex gap-3 py-4">
                    <Link href={`/mobile_store/products/${product.id}`} onClick={() => setCartOpen(false)} className="w-20 shrink-0">
                      <ProductImage src={product.images[0]} alt={product.name} sizes="80px" fit="contain" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/mobile_store/products/${product.id}`} onClick={() => setCartOpen(false)} className="line-clamp-2 text-sm font-medium text-ink hover:underline hover:underline-offset-4">{product.name}</Link>
                        <button type="button" onClick={() => removeFromCart(item.productId, item.spec, item.color)} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-stone hover:bg-cloud hover:text-ink" aria-label={`إزالة ${product.name} من السلة`}><Trash2 className="h-4 w-4" strokeWidth={1.75} /></button>
                      </div>
                      <p className="mt-1 text-xs text-mute">{item.spec} · {item.color}</p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <QuantityStepper size="sm" value={item.quantity} max={Math.max(1, product.stock)} onChange={(quantity) => updateQuantity(item.productId, item.spec, item.color, quantity)} label={`كمية ${product.name}`} />
                        <span className="tnum text-sm font-medium text-ink">{formatEGP(product.price * item.quantity)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="shrink-0 border-t border-hairline-soft bg-canvas p-5">
              <dl className="space-y-2 text-sm">
                <div className="flex items-center justify-between"><dt className="text-mute">المجموع</dt><dd className="tnum font-medium">{formatEGP(subtotal)}</dd></div>
                <div className="flex items-center justify-between"><dt className="text-mute">الشحن <span className="text-xs">(تقديري)</span></dt><dd className="tnum font-medium">{shipping === 0 ? "مجاني" : formatEGP(shipping)}</dd></div>
                <div className="flex items-center justify-between border-t border-hairline-soft pt-3 text-base"><dt className="font-medium">الإجمالي</dt><dd className="tnum font-medium">{formatEGP(total)}</dd></div>
              </dl>
              <Button asChild className="mt-4 w-full"><Link href="/mobile_store/checkout" onClick={() => setCartOpen(false)}>إتمام الطلب</Link></Button>
              <Button asChild variant="outline" className="mt-2 w-full"><a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" strokeWidth={1.75} /> اطلب على واتساب</a></Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
