"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { useMobileStore } from "@/lib/mobile/store";
import { CATEGORY_LABELS, CATEGORY_SLUGS, CONDITION_LABELS, type Category, type Condition } from "@/lib/mobile/types";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { EmptyState } from "@/components/empty-state";
import { MobileProductCard } from "./product-card";

type SortKey = "newest" | "best" | "price-asc" | "price-desc";
const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "الأحدث" },
  { value: "best", label: "الأكثر مبيعاً" },
  { value: "price-asc", label: "السعر: من الأقل للأعلى" },
  { value: "price-desc", label: "السعر: من الأعلى للأقل" },
];
const PAGE_SIZE = 12;

function isCategory(value: string | null): value is Category {
  return !!value && (CATEGORY_SLUGS as string[]).includes(value);
}
function isCondition(value: string | null): value is Condition {
  return value === "new" || value === "used";
}

export function MobileProductsBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const products = useMobileStore((state) => state.products);
  const hydrated = useMobileStore((state) => state.hydrated);

  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [conditions, setConditions] = useState<Condition[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    const category = searchParams.get("category");
    const condition = searchParams.get("condition");
    const brand = searchParams.get("brand");
    const sortParam = searchParams.get("sort") as SortKey | null;
    setQuery(q);
    setCategories(isCategory(category) ? [category] : []);
    setConditions(isCondition(condition) ? [condition] : []);
    setBrands(brand ? [brand] : []);
    if (sortParam && SORT_OPTIONS.some((option) => option.value === sortParam)) setSort(sortParam);
    setVisible(PAGE_SIZE);
  }, [searchParams]);

  const brandOptions = useMemo(() => Array.from(new Set(products.map((p) => p.brand))).sort(), [products]);

  const filtered = useMemo(() => {
    const min = priceMin === "" ? null : Number(priceMin);
    const max = priceMax === "" ? null : Number(priceMax);
    const term = query.trim().toLowerCase();
    const list = products.filter((product) => {
      if (categories.length && !categories.includes(product.category)) return false;
      if (conditions.length && !conditions.includes(product.condition)) return false;
      if (brands.length && !brands.includes(product.brand)) return false;
      if (min !== null && product.price < min) return false;
      if (max !== null && product.price > max) return false;
      if (term) {
        const haystack = `${product.name} ${product.brand} ${CATEGORY_LABELS[product.category]} ${CONDITION_LABELS[product.condition]}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
    switch (sort) {
      case "best": return list.sort((a, b) => b.sales - a.sales);
      case "price-asc": return list.sort((a, b) => a.price - b.price);
      case "price-desc": return list.sort((a, b) => b.price - a.price);
      default: return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }, [products, categories, conditions, brands, priceMin, priceMax, query, sort]);

  const activeFilterCount = categories.length + conditions.length + brands.length + (priceMin !== "" ? 1 : 0) + (priceMax !== "" ? 1 : 0);

  function toggleCategory(value: Category) {
    setCategories((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
    setVisible(PAGE_SIZE);
  }
  function toggleCondition(value: Condition) {
    setConditions((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
    setVisible(PAGE_SIZE);
  }
  function toggleBrand(value: string) {
    setBrands((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
    setVisible(PAGE_SIZE);
  }
  function resetAll() {
    setQuery(""); setCategories([]); setConditions([]); setBrands([]); setPriceMin(""); setPriceMax(""); setSort("newest"); setVisible(PAGE_SIZE);
    if (searchParams.toString()) router.replace("/mobile_store/products");
  }

  const filterPanel = (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" strokeWidth={1.75} aria-hidden />
        <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setVisible(PAGE_SIZE); }} placeholder="ابحث عن موديل..." aria-label="ابحث في المنتجات" className="h-10 w-full rounded-md border border-transparent bg-cloud pe-3 ps-9 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas" />
      </div>
      <fieldset className="mt-6 border-t border-hairline-soft pt-5">
        <legend className="mb-3 text-sm font-medium text-ink">القسم</legend>
        <div className="space-y-2.5">
          {CATEGORY_SLUGS.map((category) => (
            <label key={category} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
              <input type="checkbox" checked={categories.includes(category)} onChange={() => toggleCategory(category)} className="h-4 w-4 accent-ink" />
              {CATEGORY_LABELS[category]}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6 border-t border-hairline-soft pt-5">
        <legend className="mb-3 text-sm font-medium text-ink">الحالة</legend>
        <div className="space-y-2.5">
          {(["new", "used"] as Condition[]).map((condition) => (
            <label key={condition} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
              <input type="checkbox" checked={conditions.includes(condition)} onChange={() => toggleCondition(condition)} className="h-4 w-4 accent-ink" />
              {CONDITION_LABELS[condition]}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6 border-t border-hairline-soft pt-5">
        <legend className="mb-3 text-sm font-medium text-ink">الماركة</legend>
        <div className="max-h-56 space-y-2.5 overflow-y-auto">
          {brandOptions.map((brand) => (
            <label key={brand} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
              <input type="checkbox" checked={brands.includes(brand)} onChange={() => toggleBrand(brand)} className="h-4 w-4 accent-ink" />
              {brand}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6 border-t border-hairline-soft pt-5">
        <legend className="mb-3 text-sm font-medium text-ink">السعر (ج.م)</legend>
        <div className="flex items-center gap-2">
          <input type="number" inputMode="numeric" min={0} value={priceMin} onChange={(e) => { setPriceMin(e.target.value); setVisible(PAGE_SIZE); }} placeholder="من" aria-label="أقل سعر" className="tnum h-10 w-full rounded-md border border-transparent bg-cloud px-3 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas" />
          <span className="text-mute">—</span>
          <input type="number" inputMode="numeric" min={0} value={priceMax} onChange={(e) => { setPriceMax(e.target.value); setVisible(PAGE_SIZE); }} placeholder="لـ" aria-label="أعلى سعر" className="tnum h-10 w-full rounded-md border border-transparent bg-cloud px-3 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas" />
        </div>
      </fieldset>
      {activeFilterCount > 0 && <Button variant="outline" className="mt-6 w-full" onClick={resetAll}>مسح الفلاتر</Button>}
    </div>
  );

  return (
    <div className="container-store py-6 md:py-10">
      <nav aria-label="مسار التنقل" className="mb-3 text-xs text-mute"><Link href="/mobile_store" className="hover:text-ink">الرئيسية</Link><span className="mx-1.5">/</span><span className="text-ink">المنتجات</span></nav>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div><h1 className="type-h1">كل المنتجات</h1><p className="mt-1 text-sm text-mute">موبايلات وسماعات وساعات — جديد ومستعمل</p></div>
      </div>
      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">{filterPanel}</aside>
        <div>
          <div className="mb-5 flex items-center justify-between gap-3 border-y border-hairline-soft py-3">
            <span className="text-xs text-mute">{hydrated ? `${filtered.length} منتج` : "..."}</span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setMobileFiltersOpen(true)}><SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} /> فلاتر {activeFilterCount > 0 && `(${activeFilterCount})`}</Button>
              <label className="sr-only" htmlFor="sort-select">ترتيب</label>
              <select id="sort-select" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="h-9 rounded-md border border-hairline bg-canvas px-3 text-xs text-ink outline-none focus:border-ink">
                {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </div>
          </div>
          {!hydrated ? <div className="grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-3 lg:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-square animate-pulse bg-cloud" />)}</div>
          : filtered.length === 0 ? <EmptyState icon={SearchX} title="مفيش نتايج" description="جرّب تغيير الفلاتر أو البحث بكلمة تانية." action={<Button variant="outline" onClick={resetAll}>مسح الفلاتر</Button>} />
          : (
            <>
              <div className="grid grid-cols-2 gap-x-2 gap-y-8 md:grid-cols-3 lg:grid-cols-4">{filtered.slice(0, visible).map((product) => <MobileProductCard key={product.id} product={product} />)}</div>
              {visible < filtered.length && <div className="mt-10 flex justify-center"><Button variant="outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>عرض المزيد</Button></div>}
            </>
          )}
        </div>
      </div>
      <Dialog open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <DialogContent side="start" showClose={false} className="flex max-w-sm flex-col p-0">
          <div className="flex h-14 items-center justify-between border-b border-hairline-soft px-5"><DialogTitle className="text-base font-medium">الفلاتر</DialogTitle><button type="button" onClick={() => setMobileFiltersOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-cloud" aria-label="إغلاق"><X className="h-5 w-5" strokeWidth={1.75} /></button></div>
          <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
          <div className="border-t border-hairline-soft p-5"><Button className="w-full" onClick={() => setMobileFiltersOpen(false)}>عرض {filtered.length} منتج</Button></div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
