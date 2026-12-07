"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  MessageCircle,
  PackageSearch,
  ReceiptText,
  Search,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { PAYMENT_LABELS } from "@/lib/types";
import { formatDate, formatEGP, WHATSAPP_NUMBER } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";
import { OrderTimeline } from "@/components/order-timeline";
import { ProductImage } from "@/components/product-image";

export function TrackOrder() {
  const searchParams = useSearchParams();
  const hydrated = useStore((state) => state.hydrated);
  const orders = useStore((state) => state.orders);

  const [input, setInput] = useState("");
  const [lookupId, setLookupId] = useState("");

  useEffect(() => {
    const fromQuery = (searchParams.get("order") ?? "").trim().toUpperCase();
    if (fromQuery) {
      setInput(fromQuery);
      setLookupId(fromQuery);
    }
  }, [searchParams]);

  const normalized = input.trim().toUpperCase();
  const order = lookupId
    ? orders.find((item) => item.id.toUpperCase() === lookupId)
    : undefined;
  const notFound = lookupId !== "" && !order;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!normalized) return;
    setLookupId(normalized);
  }

  return (
    <div className="container-store py-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cloud">
          <PackageSearch className="h-6 w-6 text-ink" strokeWidth={1.75} />
        </div>
        <h1 className="type-h1 mt-4">تتبع طلبك</h1>
        <p className="mt-2 text-sm leading-relaxed text-mute">
          اكتب رقم الطلب اللي وصلك بعد الشراء، وهتعرف طلبك وصل لفين.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
              strokeWidth={1.75}
              aria-hidden
            />
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value.toUpperCase())}
              placeholder="EG-10482"
              aria-label="رقم الطلب"
              dir="ltr"
              className="tnum h-12 w-full rounded-full border border-transparent bg-cloud pe-4 ps-10 text-start text-base uppercase text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas"
            />
          </div>
          <Button type="submit" disabled={!normalized}>
            تتبع الطلب
          </Button>
        </form>
        <p className="mt-2 text-xs text-mute">
          رقم الطلب بيبدأ بـ EG- ومكون من 5 أرقام. للتجربة جرّب{" "}
          <button
            type="button"
            className="font-medium text-ink underline underline-offset-4"
            onClick={() => {
              setInput("EG-10481");
              setLookupId("EG-10481");
            }}
          >
            EG-10481
          </button>
          .
        </p>

        {notFound && (
          <div className="mt-8 border border-hairline-soft p-5">
            <div className="flex items-start gap-3">
              <ReceiptText
                className="mt-0.5 h-5 w-5 shrink-0 text-mute"
                strokeWidth={1.75}
                aria-hidden
              />
              <div>
                <p className="text-sm font-medium text-ink">
                  مفيش طلب بالرقم ده
                </p>
                <p className="mt-1 text-xs leading-relaxed text-mute">
                  راجع الرقم تاني، أو ابعتلنا على واتساب وهنساعدك نلاقيه.
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  كلمنا على واتساب
                </a>
              </div>
            </div>
          </div>
        )}

        {order && hydrated && (
          <div className="mt-8 border border-hairline-soft">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline-soft p-5">
              <div>
                <p className="text-xs text-mute">رقم الطلب</p>
                <p className="tnum text-lg font-medium text-ink">{order.id}</p>
                <p className="mt-0.5 text-xs text-mute">
                  {formatDate(order.createdAt)}
                </p>
              </div>
              <StatusBadge status={order.status} />
            </div>

            <div className="p-5">
              <OrderTimeline status={order.status} />
            </div>

            <div className="border-t border-hairline-soft p-5">
              <h2 className="text-sm font-medium text-ink">المنتجات</h2>
              <ul className="mt-3 space-y-3">
                {order.items.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-3"
                  >
                    <div className="w-14 shrink-0">
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        sizes="56px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-medium text-ink">
                        {item.name}
                      </p>
                      <p className="text-xs text-mute">
                        مقاس {item.size} · {item.color} · ×{item.quantity}
                      </p>
                    </div>
                    <span className="tnum text-sm">
                      {formatEGP(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-1.5 border-t border-hairline-soft pt-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-mute">الشحن</dt>
                  <dd className="tnum">
                    {order.shippingFee === 0
                      ? "مجاني"
                      : formatEGP(order.shippingFee)}
                  </dd>
                </div>
                <div className="flex justify-between font-medium">
                  <dt>الإجمالي</dt>
                  <dd className="tnum">{formatEGP(order.total)}</dd>
                </div>
              </dl>

              <div className="mt-4 grid gap-3 border-t border-hairline-soft pt-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs text-mute">الدفع</p>
                  <p className="mt-0.5 text-ink">
                    {PAYMENT_LABELS[order.paymentMethod]}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-mute">التوصيل</p>
                  <p className="mt-0.5 text-ink">
                    {order.customer.governorate}
                  </p>
                </div>
              </div>

              {order.status === "shipped" && (
                <p className="mt-4 bg-cloud p-3 text-xs leading-relaxed text-ink">
                  طلبك مع المندوب وفي الطريق. هيتواصل معاك على{" "}
                  <span dir="ltr">{order.customer.phone}</span> قبل التسليم.
                </p>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 border-t border-hairline-soft pt-5 text-sm text-mute">
          محتاج تعدّل طلبك؟{" "}
          <Link href="/returns" className="font-medium text-ink underline underline-offset-4">
            سياسة الاستبدال
          </Link>{" "}
          أو{" "}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline underline-offset-4"
          >
            كلمنا على واتساب
          </a>
          .
        </div>
      </div>
    </div>
  );
}
