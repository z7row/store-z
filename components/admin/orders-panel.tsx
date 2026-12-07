"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  MessageCircle,
  Phone,
  ReceiptText,
  Search,
  SearchX,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_FLOW,
  PAYMENT_LABELS,
  type OrderStatus,
} from "@/lib/types";
import { formatDate, formatEGP } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/empty-state";
import { StatusBadge } from "@/components/status-badge";
import { OrderTimeline } from "@/components/order-timeline";
import { ProductImage } from "@/components/product-image";

function StatusSelect({
  value,
  onChange,
  label,
  className,
}: {
  value: OrderStatus;
  onChange: (value: OrderStatus) => void;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("relative inline-block", className)}>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as OrderStatus)}
        aria-label={label}
        className="h-9 w-full appearance-none rounded-full border border-hairline bg-canvas pe-8 ps-3 text-xs font-medium text-ink outline-none transition-colors focus:border-ink"
      >
        {ORDER_STATUS_FLOW.map((status) => (
          <option key={status} value={status}>
            {ORDER_STATUS_LABELS[status]}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute end-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink"
        strokeWidth={1.75}
        aria-hidden
      />
    </div>
  );
}

export function OrdersPanel() {
  const orders = useStore((state) => state.orders);
  const updateOrderStatus = useStore((state) => state.updateOrderStatus);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return [...orders]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .filter((order) => {
        if (statusFilter !== "all" && order.status !== statusFilter)
          return false;
        if (!term) return true;
        return `${order.id} ${order.customer.name} ${order.customer.phone} ${order.customer.governorate}`
          .toLowerCase()
          .includes(term);
      });
  }, [orders, search, statusFilter]);

  const selected = orders.find((order) => order.id === selectedId);

  function changeStatus(id: string, status: OrderStatus) {
    updateOrderStatus(id, status);
    toast.success(`حالة الطلب ${id} بقت: ${ORDER_STATUS_LABELS[status]}`);
  }

  function resetFilters() {
    setSearch("");
    setStatusFilter("all");
  }

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
            strokeWidth={1.75}
            aria-hidden
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="ابحث برقم الطلب، الاسم، أو الموبايل..."
            aria-label="بحث في الطلبات"
            className="h-10 w-full rounded-md border border-transparent bg-cloud pe-4 ps-9 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas"
          />
        </div>
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as OrderStatus | "all")
            }
            aria-label="فلترة حسب الحالة"
            className="h-10 w-full appearance-none rounded-full border border-hairline bg-canvas pe-9 ps-4 text-sm font-medium text-ink outline-none focus:border-ink sm:w-44"
          >
            <option value="all">كل الحالات</option>
            {ORDER_STATUS_FLOW.map((status) => (
              <option key={status} value={status}>
                {ORDER_STATUS_LABELS[status]}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
            strokeWidth={1.75}
            aria-hidden
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={orders.length === 0 ? ReceiptText : SearchX}
            title={
              orders.length === 0
                ? "مفيش طلبات لسه"
                : "مفيش طلبات مطابقة"
            }
            description={
              orders.length === 0
                ? "أول ما حد يطلب من المتجر، الطلب هيظهر هنا على طول."
                : "جرّب رقم طلب أو اسم تاني، أو شيل فلتر الحالة."
            }
            action={
              orders.length > 0 ? (
                <Button variant="secondary" onClick={resetFilters}>
                  مسح الفلاتر
                </Button>
              ) : undefined
            }
          />
        </div>
      ) : (
        <>
          <div className="mt-4 hidden overflow-hidden border border-hairline-soft md:block">
            <table className="w-full text-sm">
              <caption className="sr-only">
                قائمة الطلبات وأحوالها
              </caption>
              <thead>
                <tr className="bg-cloud">
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    الطلب
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    العميل
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    التاريخ
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    الإجمالي
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    الحالة
                  </th>
                  <th className="px-4 py-3 text-end text-xs font-medium text-mute">
                    إجراء
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-hairline-soft transition-colors hover:bg-cloud/60"
                  >
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedId(order.id)}
                        className="tnum font-medium text-ink underline-offset-4 hover:underline"
                      >
                        {order.id}
                      </button>
                      <p className="text-[11px] text-mute">
                        {order.items.reduce(
                          (acc, item) => acc + item.quantity,
                          0,
                        )}{" "}
                        قطعة
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">
                        {order.customer.name}
                      </p>
                      <p className="text-[11px] text-mute">
                        {order.customer.governorate}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-mute">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="tnum px-4 py-3 font-medium">
                      {formatEGP(order.total)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusSelect
                        value={order.status}
                        label={`حالة الطلب ${order.id}`}
                        onChange={(status) => changeStatus(order.id, status)}
                      />
                    </td>
                    <td className="px-4 py-3 text-end">
                      <button
                        type="button"
                        onClick={() => setSelectedId(order.id)}
                        className="text-xs font-medium text-ink underline underline-offset-4"
                      >
                        التفاصيل
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-4 space-y-2 md:hidden">
            {filtered.map((order) => (
              <li
                key={order.id}
                className="border border-hairline-soft p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedId(order.id)}
                    className="tnum text-sm font-medium text-ink underline-offset-4 hover:underline"
                  >
                    {order.id}
                  </button>
                  <StatusBadge status={order.status} />
                </div>
                <p className="mt-2 text-sm text-ink">{order.customer.name}</p>
                <p className="text-xs text-mute">
                  {order.customer.governorate} · {formatDate(order.createdAt)}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="tnum text-sm font-medium">
                    {formatEGP(order.total)}
                  </span>
                  <div className="flex items-center gap-2">
                    <StatusSelect
                      value={order.status}
                      label={`حالة الطلب ${order.id}`}
                      onChange={(status) => changeStatus(order.id, status)}
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedId(order.id)}
                      className="text-xs font-medium text-ink underline underline-offset-4"
                    >
                      التفاصيل
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
      >
        <DialogContent
          side="end"
          showClose={false}
          className="flex w-full max-w-lg flex-col p-0"
        >
          {selected && (
            <>
              <div className="flex h-14 shrink-0 items-center justify-between border-b border-hairline-soft px-5">
                <div>
                  <DialogTitle className="tnum text-base font-medium">
                    {selected.id}
                  </DialogTitle>
                  <p className="text-[11px] text-mute">
                    {formatDate(selected.createdAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-cloud text-ink transition-colors hover:bg-hairline-soft"
                  aria-label="إغلاق تفاصيل الطلب"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StatusBadge status={selected.status} />
                  <StatusSelect
                    value={selected.status}
                    label="تغيير حالة الطلب"
                    onChange={(status) => changeStatus(selected.id, status)}
                  />
                </div>

                <div className="mt-5 border border-hairline-soft p-4">
                  <OrderTimeline status={selected.status} />
                </div>

                <section className="mt-5">
                  <h3 className="text-xs font-medium text-mute">العميل</h3>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {selected.customer.name}
                  </p>
                  <a
                    href={`tel:${selected.customer.phone}`}
                    dir="ltr"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm text-ink underline-offset-4 hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {selected.customer.phone}
                  </a>
                  <p className="mt-2 text-sm leading-relaxed text-mute">
                    {selected.customer.governorate} — {selected.customer.address}
                  </p>
                  {selected.customer.notes && (
                    <p className="mt-2 bg-cloud p-3 text-xs leading-relaxed text-ink">
                      ملاحظات: {selected.customer.notes}
                    </p>
                  )}
                </section>

                <section className="mt-5 border-t border-hairline-soft pt-4">
                  <h3 className="text-xs font-medium text-mute">المنتجات</h3>
                  <ul className="mt-2 space-y-3">
                    {selected.items.map((item) => (
                      <li
                        key={`${item.productId}-${item.size}-${item.color}`}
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
                          <p className="line-clamp-2 text-sm font-medium text-ink">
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
                      <dt className="text-mute">المجموع</dt>
                      <dd className="tnum">{formatEGP(selected.subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-mute">الشحن</dt>
                      <dd className="tnum">
                        {selected.shippingFee === 0
                          ? "مجاني"
                          : formatEGP(selected.shippingFee)}
                      </dd>
                    </div>
                    <div className="flex justify-between font-medium">
                      <dt>الإجمالي</dt>
                      <dd className="tnum">{formatEGP(selected.total)}</dd>
                    </div>
                  </dl>
                </section>

                <section className="mt-5 border-t border-hairline-soft pt-4">
                  <h3 className="text-xs font-medium text-mute">الدفع</h3>
                  <p className="mt-1 text-sm text-ink">
                    {PAYMENT_LABELS[selected.paymentMethod]}
                  </p>
                </section>
              </div>

              <div className="shrink-0 border-t border-hairline-soft p-4">
                <Button asChild variant="outline" className="w-full">
                  <a
                    href={`https://wa.me/2${selected.customer.phone.replace(/^0/, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    واتساب العميل
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
