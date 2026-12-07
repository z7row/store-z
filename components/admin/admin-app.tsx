"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, LogOut, Package, ReceiptText } from "lucide-react";
import { useStore } from "@/lib/store";
import { StoreHydrator } from "@/components/store-hydrator";
import { Logo } from "@/components/logo";
import { AdminLogin } from "./admin-login";
import { AdminStats } from "./admin-stats";
import { OrdersPanel } from "./orders-panel";
import { ProductsPanel } from "./products-panel";

const SESSION_KEY = "store-x-admin-demo";

export function AdminApp() {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [tab, setTab] = useState<"orders" | "products">("orders");
  const orders = useStore((state) => state.orders);
  const products = useStore((state) => state.products);

  useEffect(() => {
    try {
      setAuthed(window.sessionStorage.getItem(SESSION_KEY) === "1");
    } catch {
      setAuthed(false);
    }
    setChecked(true);
  }, []);

  function login() {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // sessionStorage may be unavailable — demo keeps working in memory.
    }
    setAuthed(true);
  }

  function logout() {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setAuthed(false);
  }

  if (!checked) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-pulse rounded-full bg-cloud" />
      </div>
    );
  }

  if (!authed) {
    return <AdminLogin onLogin={login} />;
  }

  return (
    <div className="min-h-screen bg-canvas">
      <StoreHydrator />
      <header className="sticky top-0 z-30 border-b border-hairline-soft bg-canvas">
        <div className="container-store flex h-14 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden h-5 w-px bg-hairline sm:block" aria-hidden />
            <span className="hidden text-sm font-medium text-ink sm:block">
              لوحة التحكم
            </span>
            <span className="rounded-full bg-cloud px-2.5 py-0.5 text-[10px] font-medium text-ink">
              تجريبي
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink transition-colors hover:bg-cloud"
            >
              عرض المتجر
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-cloud"
              aria-label="تسجيل الخروج"
              title="تسجيل الخروج"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <main className="container-store py-6 md:py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="type-h2 md:text-[28px]">نظرة عامة</h1>
            <p className="mt-1 text-xs text-mute">
              تغييرات الطلبات والمخزون بتظهر فوراً في المتجر وصفحة التتبع.
            </p>
          </div>
        </div>

        <div className="mt-5">
          <AdminStats />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-hairline-soft pb-3">
          <div className="flex items-center gap-1 rounded-full bg-cloud p-1">
            <button
              type="button"
              onClick={() => setTab("orders")}
              className={
                tab === "orders"
                  ? "inline-flex h-9 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-canvas"
                  : "inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink transition-colors hover:bg-canvas"
              }
            >
              <ReceiptText className="h-4 w-4" strokeWidth={1.75} />
              الطلبات
              <span
                className={
                  tab === "orders"
                    ? "text-canvas/70"
                    : "text-mute"
                }
              >
                ({orders.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTab("products")}
              className={
                tab === "products"
                  ? "inline-flex h-9 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-canvas"
                  : "inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink transition-colors hover:bg-canvas"
              }
            >
              <Package className="h-4 w-4" strokeWidth={1.75} />
              المنتجات
              <span
                className={
                  tab === "products"
                    ? "text-canvas/70"
                    : "text-mute"
                }
              >
                ({products.length})
              </span>
            </button>
          </div>
        </div>

        <div className="mt-5">
          {tab === "orders" ? <OrdersPanel /> : <ProductsPanel />}
        </div>
      </main>
    </div>
  );
}
