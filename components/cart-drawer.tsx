"use client";

import Link from "next/link";
import { MessageCircle, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore, cartLines, cartSubtotal, cartCount } from "@/lib/store";
import { FREE_SHIPPING_THRESHOLD, shippingFeeFor } from "@/lib/governorates";
import {
  cartWhatsAppMessage,
  formatEGP,
  waLink,
} from "@/lib/utils";
import { Button } from "./ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "./ui/dialog";
import { QuantityStepper } from "./quantity-stepper";
import { ProductImage } from "./product-image";
import { EmptyState } from "./empty-state";

export function CartDrawer() {
  const cart = useStore((state) => state.cart);
  const products = useStore((state) => state.products);
  const cartOpen = useStore((state) => state.cartOpen);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);

  const lines = cartLines(cart, products);
  const count = cartCount(cart);
  const subtotal = cartSubtotal(cart, products);
  const shipping = subtotal > 0 ? shippingFeeFor(subtotal, "القاهرة") : 0;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const waMessage = cartWhatsAppMessage(
    lines.map(({ item, product }) => ({
      name: product.name,
      size: item.size,
      color: item.color,
      quantity: item.quantity,
      price: product.price,
    })),
    total,
  );

  return (
    <Dialog open={cartOpen} onOpenChange={setCartOpen}>
      <DialogContent
        side="end"
        showClose={false}
        className="flex w-full max-w-md flex-col p-0"
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-hairline-soft px-5">
          <DialogTitle className="text-base font-medium">
            السلة{" "}
            <span className="tnum text-mute">({count})</span>
          </DialogTitle>
          <DialogClose
            className="flex h-10 w-10 items-center justify-center rounded-full bg-cloud text-ink transition-colors hover:bg-hairline-soft"
            aria-label="إغلاق السلة"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </DialogClose>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 items-center justify-center p-5">
            <EmptyState
              icon={ShoppingBag}
              title="السلة فاضية"
              description="لسه مضفتش حاجة. بص على وصل حديثاً واختار اللي يعجبك."
              className="w-full rounded-none"
              action={
                <Button asChild onClick={() => setCartOpen(false)}>
                  <Link href="/products">ابدأ التسوق</Link>
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              <div className="py-4">
                <p className="text-xs text-mute">
                  {remaining > 0
                    ? `ضيف ${formatEGP(remaining)} كمان وتاخد شحن مجاني`
                    : "شحن مجاني على الطلب ده"}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-cloud">
                  <div
                    className="h-full bg-ink transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-hairline-soft border-t border-hairline-soft">
                {lines.map(({ item, product }) => (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex gap-3 py-4"
                  >
                    <Link
                      href={`/products/${product.id}`}
                      onClick={() => setCartOpen(false)}
                      className="w-20 shrink-0"
                    >
                      <ProductImage
                        src={product.images[0]}
                        alt={product.name}
                        sizes="80px"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${product.id}`}
                          onClick={() => setCartOpen(false)}
                          className="line-clamp-2 text-sm font-medium text-ink hover:underline hover:underline-offset-4"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(
                              item.productId,
                              item.size,
                              item.color,
                            )
                          }
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-stone transition-colors hover:bg-cloud hover:text-ink"
                          aria-label={`إزالة ${product.name} من السلة`}
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-mute">
                        مقاس {item.size} · {item.color}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <QuantityStepper
                          size="sm"
                          value={item.quantity}
                          max={Math.max(1, product.stock)}
                          onChange={(quantity) =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              quantity,
                            )
                          }
                          label={`كمية ${product.name}`}
                        />
                        <span className="tnum text-sm font-medium text-ink">
                          {formatEGP(product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0 border-t border-hairline-soft bg-canvas p-5">
              <dl className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-mute">المجموع</dt>
                  <dd className="tnum font-medium">{formatEGP(subtotal)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-mute">
                    الشحن <span className="text-xs">(تقديري)</span>
                  </dt>
                  <dd className="tnum font-medium">
                    {shipping === 0 ? "مجاني" : formatEGP(shipping)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-hairline-soft pt-3 text-base">
                  <dt className="font-medium">الإجمالي</dt>
                  <dd className="tnum font-medium">{formatEGP(total)}</dd>
                </div>
              </dl>
              <p className="mt-2 text-[11px] text-mute">
                الشحن النهائي بيتحدد حسب المحافظة في صفحة الطلب.
              </p>

              <Button asChild className="mt-4 w-full">
                <Link href="/checkout" onClick={() => setCartOpen(false)}>
                  إتمام الطلب
                </Link>
              </Button>
              <Button asChild variant="outline" className="mt-2 w-full">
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
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
