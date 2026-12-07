"use client";

import { useMemo } from "react";
import {
  ClipboardList,
  TriangleAlert,
  Trophy,
  Wallet,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatEGP } from "@/lib/utils";

export function AdminStats() {
  const orders = useStore((state) => state.orders);
  const products = useStore((state) => state.products);

  const stats = useMemo(() => {
    const today = new Date().toDateString();
    const todaysOrders = orders.filter(
      (order) => new Date(order.createdAt).toDateString() === today,
    );
    const todaySales = todaysOrders.reduce(
      (acc, order) => acc + order.total,
      0,
    );
    const topProduct = [...products].sort((a, b) => b.sales - a.sales)[0];
    const lowStock = products.filter((product) => product.stock <= 5);
    const outOfStock = products.filter((product) => product.stock === 0);

    return {
      todaySales,
      todaysOrders: todaysOrders.length,
      totalOrders: orders.length,
      topProduct,
      lowStock,
      outOfStock,
    };
  }, [orders, products]);

  const cards = [
    {
      label: "مبيعات اليوم",
      value: formatEGP(stats.todaySales),
      hint: `${stats.todaysOrders} طلبات النهاردة`,
      icon: Wallet,
    },
    {
      label: "إجمالي الطلبات",
      value: String(stats.totalOrders),
      hint: "من بداية المتجر",
      icon: ClipboardList,
    },
    {
      label: "أفضل منتج",
      value: stats.topProduct?.name ?? "—",
      hint: stats.topProduct
        ? `${stats.topProduct.sales} مبيعة`
        : "لسه مفيش مبيعات",
      icon: Trophy,
      small: true,
    },
    {
      label: "مخزون منخفض",
      value: String(stats.lowStock.length),
      hint: `${stats.outOfStock.length} منتج خلص`,
      icon: TriangleAlert,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 md:gap-3 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="bg-cloud p-4 md:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-mute">{card.label}</p>
            <card.icon
              className="h-4 w-4 text-mute"
              strokeWidth={1.75}
              aria-hidden
            />
          </div>
          <p
            className={
              card.small
                ? "mt-3 line-clamp-1 text-base font-medium text-ink md:text-lg"
                : "tnum mt-3 text-2xl font-medium text-ink"
            }
            title={card.value}
          >
            {card.value}
          </p>
          <p className="mt-1 text-[11px] text-mute">{card.hint}</p>
        </div>
      ))}
    </div>
  );
}
