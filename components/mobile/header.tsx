"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Menu, Search, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useMobileStore, cartCount } from "@/lib/mobile/store";
import { CATEGORY_LABELS, CATEGORY_SLUGS } from "@/lib/mobile/types";
import { MobileCartDrawer } from "./cart-drawer";

const NAV_LINKS = [
  { href: "/mobile_store/products?category=phones", label: "موبايلات" },
  { href: "/mobile_store/products?category=headphones", label: "سماعات" },
  { href: "/mobile_store/products?category=watches", label: "ساعات" },
  { href: "/mobile_store/products?condition=new", label: "جديد" },
  { href: "/mobile_store/products?condition=used", label: "مستعمل" },
];

export function MobileHeader() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileSearch, setMobileSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cart = useMobileStore((state) => state.cart);
  const setCartOpen = useMobileStore((state) => state.setCartOpen);
  const count = cartCount(cart);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    const term = query.trim();
    router.push(term ? `/mobile_store/products?q=${encodeURIComponent(term)}` : "/mobile_store/products");
    setMobileSearch(false);
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-hairline-soft bg-canvas">
        <div className="container-store grid h-14 grid-cols-[auto_1fr_auto] items-center gap-4">
          <button type="button" onClick={() => setMenuOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-cloud md:hidden" aria-label="فتح القائمة">
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <div className="flex items-center md:hidden"><Logo /></div>
          <div className="hidden md:flex items-center">
            <Logo className="hidden sm:flex" />
          </div>
          <nav className="hidden items-center justify-center gap-6 md:flex" aria-label="التصفح الرئيسي">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="py-2 text-sm font-medium text-ink hover:text-mute">{link.label}</Link>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-1.5">
            <form onSubmit={submitSearch} className="relative hidden w-56 lg:block" role="search">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" strokeWidth={1.75} aria-hidden />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="دور على موديل..." aria-label="ابحث في متجر الموبايلات" className="h-10 w-full rounded-md border border-transparent bg-cloud pe-4 ps-9 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas" />
            </form>
            <button type="button" onClick={() => setMobileSearch((open) => !open)} className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-cloud lg:hidden" aria-label="بحث" aria-expanded={mobileSearch}>
              {mobileSearch ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Search className="h-5 w-5" strokeWidth={1.75} />}
            </button>
            <ThemeToggle />
            <button type="button" onClick={() => setCartOpen(true)} className="relative flex h-10 w-10 items-center justify-center rounded-full bg-cloud text-ink hover:bg-hairline-soft" aria-label={`السلة، ${count} قطعة`}>
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
              {count > 0 && <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold leading-none text-canvas">{count}</span>}
            </button>
          </div>
        </div>
        {mobileSearch && (
          <div className="border-t border-hairline-soft bg-canvas px-4 py-3 lg:hidden">
            <form onSubmit={submitSearch} className="relative" role="search">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" strokeWidth={1.75} aria-hidden />
              <input type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="دور على iPhone أو اندرويد..." aria-label="ابحث في متجر الموبايلات" className="h-11 w-full rounded-md border border-transparent bg-cloud pe-4 ps-9 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas" />
            </form>
          </div>
        )}
      </header>

      <MobileCartDrawer />

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent side="start" showClose={false} className="flex max-w-xs flex-col p-0">
          <div className="flex h-14 items-center justify-between border-b border-hairline-soft px-5">
            <Logo />
            <DialogTitle className="sr-only">القائمة</DialogTitle>
            <button type="button" onClick={() => setMenuOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-cloud" aria-label="إغلاق القائمة"><X className="h-5 w-5" strokeWidth={1.75} /></button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <p className="mb-2 text-xs font-medium text-mute">تسوق حسب القسم</p>
            <ul className="mb-6 space-y-1">
              {CATEGORY_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link href={`/mobile_store/products?category=${slug}`} onClick={() => setMenuOpen(false)} className="flex items-center justify-between py-3 text-base font-medium text-ink">
                    {CATEGORY_LABELS[slug]} <ChevronLeft className="h-4 w-4 text-mute" strokeWidth={1.75} />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mb-2 text-xs font-medium text-mute">روابط سريعة</p>
            <ul className="space-y-1">
              {[
                { href: "/mobile_store/products", label: "كل المنتجات" },
                { href: "/mobile_store/products?condition=new", label: "جديد" },
                { href: "/mobile_store/products?condition=used", label: "مستعمل" },
                { href: "/mobile_store/track", label: "تتبع الطلب" },
                { href: "/mobile_store/returns", label: "الشحن والاسترجاع" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between py-3 text-base text-ink">
                    {link.label} <ChevronLeft className="h-4 w-4 text-mute" strokeWidth={1.75} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-hairline-soft p-5">
            <Button className="w-full" onClick={() => { setMenuOpen(false); setCartOpen(true); }}>
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} /> السلة ({count})
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
