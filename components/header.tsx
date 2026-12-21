"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  LayoutDashboard,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { Logo } from "./logo";
import { CartDrawer } from "./cart-drawer";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { useStore, cartCount } from "@/lib/store";
import { CATEGORY_LABELS, CATEGORY_SLUGS } from "@/lib/types";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/products?category=sneakers", label: "سنيكرز" },
  { href: "/products?category=tshirts", label: "تيشيرتات" },
  { href: "/products?category=tops", label: "ملابس علوية" },
  { href: "/products?sort=newest", label: "وصل حديثاً" },
  { href: "/products", label: "كل المنتجات" },
];

export function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileSearch, setMobileSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cart = useStore((state) => state.cart);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const count = cartCount(cart);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    const term = query.trim();
    router.push(term ? `/products?q=${encodeURIComponent(term)}` : "/products");
    setMobileSearch(false);
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-hairline-soft bg-canvas">
        <div className="container-store grid h-14 grid-cols-[auto_1fr_auto] items-center gap-4 md:grid-cols-[auto_1fr_auto]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-cloud md:hidden"
              aria-label="فتح القائمة"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <Logo className="hidden sm:flex" />
          </div>

          <div className="flex items-center justify-center sm:hidden">
            <Logo />
          </div>

          <nav
            className="hidden items-center justify-center gap-6 md:flex"
            aria-label="التصفح الرئيسي"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-2 text-sm font-medium text-ink transition-colors hover:text-mute after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-ink after:transition-transform hover:after:scale-x-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-1.5">
            <form
              onSubmit={submitSearch}
              className="relative hidden w-56 lg:block"
              role="search"
            >
              <Search
                className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
                strokeWidth={1.75}
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="دور على موديل..."
                aria-label="ابحث في المتجر"
                className="h-10 w-full rounded-md border border-transparent bg-cloud pe-4 ps-9 text-sm text-ink outline-none transition-colors placeholder:text-mute focus:border-ink focus:bg-canvas"
              />
            </form>

            <button
              type="button"
              onClick={() => setMobileSearch((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-cloud lg:hidden"
              aria-label="بحث"
              aria-expanded={mobileSearch}
            >
              {mobileSearch ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Search className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>

            <Link
              href="/admin"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-cloud sm:flex"
              aria-label="لوحة التحكم"
              title="لوحة التحكم"
            >
              <LayoutDashboard className="h-5 w-5" strokeWidth={1.75} />
            </Link>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-cloud text-ink transition-colors hover:bg-hairline-soft"
              aria-label={`السلة، ${count} قطعة`}
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
              {count > 0 && (
                <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold leading-none text-canvas">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {mobileSearch && (
          <div className="border-t border-hairline-soft bg-canvas px-4 py-3 lg:hidden">
            <form onSubmit={submitSearch} className="relative" role="search">
              <Search
                className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
                strokeWidth={1.75}
                aria-hidden
              />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="دور على سنيكرز أو تيشيرت..."
                aria-label="ابحث في المتجر"
                className="h-11 w-full rounded-md border border-transparent bg-cloud pe-4 ps-9 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas"
              />
            </form>
          </div>
        )}
      </header>

      <CartDrawer />

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent
          side="start"
          showClose={false}
          className="flex max-w-xs flex-col p-0"
        >
          <div className="flex h-14 items-center justify-between border-b border-hairline-soft px-5">
            <Logo />
            <DialogTitle className="sr-only">القائمة</DialogTitle>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-cloud"
              aria-label="إغلاق القائمة"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            <p className="mb-2 text-xs font-medium text-mute">تسوق حسب القسم</p>
            <ul className="mb-6 space-y-1">
              {CATEGORY_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/products?category=${slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-3 text-base font-medium text-ink"
                  >
                    {CATEGORY_LABELS[slug]}
                    <ChevronLeft
                      className="h-4 w-4 text-mute"
                      strokeWidth={1.75}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mb-2 text-xs font-medium text-mute">روابط سريعة</p>
            <ul className="mb-6 space-y-1">
              {[
                { href: "/products", label: "كل المنتجات" },
                { href: "/track", label: "تتبع الطلب" },
                { href: "/returns", label: "الشحن والاسترجاع" },
                { href: "/admin", label: "لوحة التحكم" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-3 text-base text-ink"
                  >
                    {link.label}
                    <ChevronLeft
                      className="h-4 w-4 text-mute"
                      strokeWidth={1.75}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="border-t border-hairline-soft pt-5">
              <p className="text-sm text-mute">محتاج مساعدة؟</p>
              <a
                href="tel:+201001234567"
                dir="ltr"
                className={cn(
                  "mt-1 inline-block text-base font-medium text-ink",
                  "underline underline-offset-4",
                )}
              >
                +20 100 123 4567
              </a>
            </div>
          </div>

          <div className="border-t border-hairline-soft p-5">
            <Button
              className="w-full"
              onClick={() => {
                setMenuOpen(false);
                setCartOpen(true);
              }}
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              السلة ({count})
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
