"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";
import {
  CATEGORY_LABELS,
  CATEGORY_SLUGS,
  type Category,
  type Product,
} from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { EmptyState } from "@/components/empty-state";
import { ProductCard } from "@/components/product-card";

type SortKey = "newest" | "best" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "الأحدث" },
  { value: "best", label: "الأكثر مبيعاً" },
  { value: "price-asc", label: "السعر: من الأقل للأعلى" },
  { value: "price-desc", label: "السعر: من الأعلى للأقل" },
];

const ALL_SIZES = [
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
];

const PAGE_SIZE = 8;

function isCategory(value: string | null): value is Category {
  return !!value && (CATEGORY_SLUGS as string[]).includes(value);
}

export function ProductsBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const products = useStore((state) => state.products);

  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    const category = searchParams.get("category");
    const sortParam = searchParams.get("sort") as SortKey | null;
    setQuery(q);
    setCategories(isCategory(category) ? [category] : []);
    if (
      sortParam &&
      SORT_OPTIONS.some((option) => option.value === sortParam)
    ) {
      setSort(sortParam);
    }
    setVisible(PAGE_SIZE);
  }, [searchParams]);

  const brandOptions = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).sort(),
    [products],
  );

  const filtered = useMemo(() => {
    const min = priceMin === "" ? null : Number(priceMin);
    const max = priceMax === "" ? null : Number(priceMax);
    const term = query.trim().toLowerCase();

    const list = products.filter((product) => {
      if (categories.length && !categories.includes(product.category))
        return false;
      if (sizes.length && !sizes.some((size) => product.sizes.includes(size)))
        return false;
      if (brands.length && !brands.includes(product.brand)) return false;
      if (min !== null && product.price < min) return false;
      if (max !== null && product.price > max) return false;
      if (term) {
        const haystack = `${product.name} ${product.brand} ${
          CATEGORY_LABELS[product.category]
        }`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });

    switch (sort) {
      case "best":
        return list.sort((a, b) => b.sales - a.sales);
      case "price-asc":
        return list.sort((a, b) => a.price - b.price);
      case "price-desc":
        return list.sort((a, b) => b.price - a.price);
      default:
        return list.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
    }
  }, [products, categories, sizes, brands, priceMin, priceMax, query, sort]);

  const activeFilterCount =
    categories.length +
    sizes.length +
    brands.length +
    (priceMin !== "" ? 1 : 0) +
    (priceMax !== "" ? 1 : 0);

  function toggleCategory(value: Category) {
    setCategories((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
    setVisible(PAGE_SIZE);
  }

  function toggleSize(value: string) {
    setSizes((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
    setVisible(PAGE_SIZE);
  }

  function toggleBrand(value: string) {
    setBrands((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
    setVisible(PAGE_SIZE);
  }

  function resetAll() {
    setQuery("");
    setCategories([]);
    setSizes([]);
    setBrands([]);
    setPriceMin("");
    setPriceMax("");
    setSort("newest");
    setVisible(PAGE_SIZE);
    if (searchParams.toString()) router.replace("/products");
  }

  const filterPanel = (
    <div>
      <div className="relative">
        <Search
          className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
          strokeWidth={1.75}
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setVisible(PAGE_SIZE);
          }}
          placeholder="ابحث..."
          aria-label="ابحث في المنتجات"
          className="h-10 w-full rounded-md border border-transparent bg-cloud pe-3 ps-9 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas"
        />
      </div>

      <fieldset className="mt-6 border-t border-hairline-soft pt-5">
        <legend className="mb-3 text-sm font-medium text-ink">القسم</legend>
        <div className="space-y-2.5">
          {CATEGORY_SLUGS.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-ink"
            >
              <input
                type="checkbox"
                checked={categories.includes(category)}
                onChange={() => toggleCategory(category)}
                className="h-4 w-4 shrink-0 cursor-pointer accent-ink"
              />
              {CATEGORY_LABELS[category]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-hairline-soft pt-5">
        <legend className="mb-3 text-sm font-medium text-ink">المقاس</legend>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => {
            const active = sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                aria-pressed={active}
                className={cn(
                  "tnum h-8 min-w-9 rounded-full border px-2 text-xs font-medium transition-colors",
                  active
                    ? "border-ink bg-ink text-canvas"
                    : "border-hairline bg-canvas text-ink hover:border-ink",
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-hairline-soft pt-5">
        <legend className="mb-3 text-sm font-medium text-ink">
          السعر (ج.م)
        </legend>
        <div className="flex items-center gap-2">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={priceMin}
            onChange={(event) => {
              setPriceMin(event.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder="من"
            aria-label="أقل سعر"
            className="tnum h-10 w-full rounded-md border border-transparent bg-cloud px-3 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas"
          />
          <span className="text-mute">—</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={priceMax}
            onChange={(event) => {
              setPriceMax(event.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder="إلى"
            aria-label="أعلى سعر"
            className="tnum h-10 w-full rounded-md border border-transparent bg-cloud px-3 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas"
          />
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-hairline-soft pt-5">
        <legend className="mb-3 text-sm font-medium text-ink">الماركة</legend>
        <div className="space-y-2.5">
          {brandOptions.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-ink"
            >
              <input
                type="checkbox"
                checked={brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 shrink-0 cursor-pointer accent-ink"
              />
              {brand}
            </label>
          ))}
        </div>
      </fieldset>

      {activeFilterCount > 0 && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-6 w-full"
          onClick={resetAll}
        >
          مسح كل الفلاتر ({activeFilterCount})
        </Button>
      )}
    </div>
  );

  return (
    <div className="container-store py-6 md:py-10">
      <nav aria-label="مسار التنقل" className="mb-3 text-xs text-mute">
        <Link href="/" className="hover:text-ink">
          الرئيسية
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">كل المنتجات</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="type-h1">كل المنتجات</h1>
          <p className="mt-1 text-sm text-mute">
            {filtered.length} منتج متاح
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-hairline px-4 text-sm font-medium text-ink transition-colors hover:border-ink lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} />
            الفلاتر
            {activeFilterCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] text-canvas">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="relative">
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              aria-label="ترتيب المنتجات"
              className="h-10 appearance-none rounded-full border border-hairline bg-canvas pe-9 ps-4 text-sm font-medium text-ink outline-none focus:border-ink"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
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
      </div>

      {query.trim() && (
        <div className="mt-4 flex items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-cloud px-3 py-1.5 text-xs text-ink">
            نتايج البحث عن: {query}
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="مسح البحث"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </span>
        </div>
      )}

      <div className="mt-6 lg:mt-8 lg:grid lg:grid-cols-[240px_1fr] lg:gap-10">
        <aside
          className="hidden lg:block"
          aria-label="فلاتر المنتجات"
        >
          <div className="sticky top-24">{filterPanel}</div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="مفيش نتايج للبحث ده"
              description="جرّب كلمة تانية أو شيل شوية فلاتر، وأكيد هتلاقي حاجة تعجبك."
              action={
                <Button variant="secondary" onClick={resetAll}>
                  مسح كل الفلاتر
                </Button>
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-3 md:gap-x-4">
                {filtered.slice(0, visible).map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="text-xs text-mute">
                  بنعرض {Math.min(visible, filtered.length)} من{" "}
                  {filtered.length}
                </p>
                {visible < filtered.length && (
                  <Button
                    variant="secondary"
                    onClick={() => setVisible((value) => value + PAGE_SIZE)}
                  >
                    عرض المزيد
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <Dialog open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <DialogContent
          side="start"
          showClose={false}
          className="flex max-w-xs flex-col p-0"
        >
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-hairline-soft px-5">
            <DialogTitle className="text-base font-medium">
              الفلاتر
              {activeFilterCount > 0 && (
                <span className="ms-2 text-sm text-mute">
                  ({activeFilterCount})
                </span>
              )}
            </DialogTitle>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-cloud"
              aria-label="إغلاق الفلاتر"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">{filterPanel}</div>
          <div className="shrink-0 border-t border-hairline-soft p-4">
            <Button
              className="w-full"
              onClick={() => setMobileFiltersOpen(false)}
            >
              عرض {filtered.length} منتج
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
