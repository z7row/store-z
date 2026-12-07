"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  CircleCheck,
  Copy,
  MapPin,
  ReceiptText,
} from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { PAYMENT_LABELS } from "@/lib/types";
import { formatDate, formatEGP } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/product-image";
import { OrderTimeline } from "@/components/order-timeline";
import { EmptyState } from "@/components/empty-state";

export function OrderConfirmation({ id }: { id: string }) {
  const hydrated = useStore((state) => state.hydrated);
  const order = useStore((state) =>
    state.orders.find((item) => item.id === id),
  );
  const [copied, setCopied] = useState(false);

  async function copyId() {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      toast.success("تم نسخ رقم الطلب");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("مش قادر أنسخ، اكتب الرقم يدوي");
    }
  }

  if (!hydrated) {
    return (
      <div className="container-store py-10">
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="h-14 w-14 animate-pulse rounded-full bg-cloud" />
          <div className="h-8 w-64 animate-pulse bg-cloud" />
          <div className="h-4 w-80 animate-pulse bg-cloud" />
          <div className="h-40 animate-pulse bg-cloud" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container-store py-10">
        <EmptyState
          icon={ReceiptText}
          title="الطلب مش موجود"
          description="ممكن رقم الطلب غلط، أو الطلب اتعمل على متصفح تاني. جرّب تدور عليه من صفحة تتبع الطلب."
          action={
            <Button asChild>
              <Link href="/track">تتبع الطلب</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-store py-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cloud">
          <CircleCheck className="h-7 w-7 text-success" strokeWidth={1.75} />
        </div>
        <h1 className="type-h1 mt-5">تم استلام طلبك</h1>
        <p className="mt-2 text-sm leading-relaxed text-mute">
          شكراً {order.customer.name.split(" ")[0]}. هنتواصل معاك على{" "}
          <span dir="ltr" className="font-medium text-ink">
            {order.customer.phone}
          </span>{" "}
          لتأكيد الطلب قبل الشحن.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 border border-hairline-soft p-4">
          <div>
            <p className="text-xs text-mute">رقم الطلب</p>
            <p className="tnum text-lg font-medium text-ink">{order.id}</p>
          </div>
          <button
            type="button"
            onClick={copyId}
            className="ms-auto flex h-9 items-center gap-1.5 rounded-full bg-cloud px-3 text-xs font-medium text-ink transition-colors hover:bg-hairline-soft"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
            {copied ? "اتنسخ" : "نسخ الرقم"}
          </button>
        </div>

        <div className="mt-6 border border-hairline-soft p-5">
          <OrderTimeline status={order.status} />
        </div>

        <div className="mt-6">
          <h2 className="text-base font-medium text-ink">تفاصيل الطلب</h2>
          <ul className="mt-3 divide-y divide-hairline-soft border-y border-hairline-soft">
            {order.items.map((item) => (
              <li key={`${item.productId}-${item.size}`} className="flex gap-3 py-3">
                <div className="w-16 shrink-0">
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    sizes="64px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-medium text-ink">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-mute">
                    مقاس {item.size} · {item.color} · ×{item.quantity}
                  </p>
                </div>
                <span className="tnum shrink-0 text-sm font-medium">
                  {formatEGP(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-mute">المجموع</dt>
              <dd className="tnum">{formatEGP(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">الشحن</dt>
              <dd className="tnum">
                {order.shippingFee === 0
                  ? "مجاني"
                  : formatEGP(order.shippingFee)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-hairline-soft pt-3 text-base font-medium">
              <dt>الإجمالي</dt>
              <dd className="tnum">{formatEGP(order.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 grid gap-4 border border-hairline-soft p-5 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs text-mute">طريقة الدفع</p>
            <p className="mt-1 font-medium text-ink">
              {PAYMENT_LABELS[order.paymentMethod]}
            </p>
          </div>
          <div>
            <p className="text-xs text-mute">تاريخ الطلب</p>
            <p className="mt-1 text-ink">{formatDate(order.createdAt)}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-mute">عنوان التوصيل</p>
            <p className="mt-1 flex items-start gap-1.5 text-ink">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
              {order.customer.governorate} — {order.customer.address}
            </p>
          </div>
          {order.customer.notes && (
            <div className="sm:col-span-2">
              <p className="text-xs text-mute">ملاحظات</p>
              <p className="mt-1 text-ink">{order.customer.notes}</p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Button asChild className="flex-1">
            <Link href={`/track?order=${order.id}`}>تتبع الطلب</Link>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link href="/products">كمل تسوق</Link>
          </Button>
        </div>

        <p className="mt-5 text-center text-xs text-mute">
          احتفظ برقم الطلب عشان تقدر تتابع حالته في أي وقت.
        </p>
      </div>
    </div>
  );
}
