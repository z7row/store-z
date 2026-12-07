"use client";

import { useMemo, useState } from "react";
import {
  Package,
  Pencil,
  Plus,
  Search,
  SearchX,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { CATEGORY_LABELS, type Product } from "@/lib/types";
import { cn, formatEGP } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/empty-state";
import { ProductImage } from "@/components/product-image";
import { ProductFormDialog } from "./product-form-dialog";

export function ProductsPanel() {
  const products = useStore((state) => state.products);
  const updateProduct = useStore((state) => state.updateProduct);
  const deleteProduct = useStore((state) => state.deleteProduct);

  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((product) => {
      if (!term) return true;
      return `${product.name} ${product.brand} ${
        CATEGORY_LABELS[product.category]
      }`
        .toLowerCase()
        .includes(term);
    });
  }, [products, search]);

  function openAdd() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(product: Product) {
    setEditing(product);
    setFormOpen(true);
  }

  function changeStock(product: Product, value: string) {
    const stock = Math.max(0, Math.round(Number(value) || 0));
    updateProduct(product.id, {
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice,
      stock,
      description: product.description,
      sizes: product.sizes,
      colors: product.colors,
      images: product.images,
    });
  }

  function confirmDelete() {
    if (!deleting) return;
    deleteProduct(deleting.id);
    toast.success("تم حذف المنتج", { description: deleting.name });
    setDeleting(null);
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
            placeholder="ابحث باسم المنتج أو الماركة..."
            aria-label="بحث في المنتجات"
            className="h-10 w-full rounded-md border border-transparent bg-cloud pe-4 ps-9 text-sm text-ink outline-none placeholder:text-mute focus:border-ink focus:bg-canvas"
          />
        </div>
        <Button size="sm" onClick={openAdd} className="shrink-0">
          <Plus className="h-4 w-4" strokeWidth={1.75} />
          إضافة منتج
        </Button>
      </div>

      <p className="mt-2 text-[11px] text-mute">
        تعديل المخزون بيتحفظ فوراً. {filtered.length} منتج ظاهر.
      </p>

      {filtered.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={products.length === 0 ? Package : SearchX}
            title={
              products.length === 0 ? "مفيش منتجات" : "مفيش نتايج مطابقة"
            }
            description={
              products.length === 0
                ? "ابدأ بإضافة أول منتج للمتجر."
                : "جرّب كلمة بحث تانية أو شيل البحث."
            }
            action={
              products.length === 0 ? (
                <Button onClick={openAdd}>إضافة منتج</Button>
              ) : (
                <Button variant="secondary" onClick={() => setSearch("")}>
                  مسح البحث
                </Button>
              )
            }
          />
        </div>
      ) : (
        <>
          <div className="mt-4 hidden overflow-hidden border border-hairline-soft md:block">
            <table className="w-full text-sm">
              <caption className="sr-only">قائمة المنتجات</caption>
              <thead>
                <tr className="bg-cloud">
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    المنتج
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    القسم
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    السعر
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    المخزون
                  </th>
                  <th className="px-4 py-3 text-start text-xs font-medium text-mute">
                    مبيعات
                  </th>
                  <th className="px-4 py-3 text-end text-xs font-medium text-mute">
                    إجراءات
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-hairline-soft transition-colors hover:bg-cloud/60"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 shrink-0">
                          <ProductImage
                            src={product.images[0]}
                            alt={product.name}
                            sizes="48px"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="line-clamp-1 font-medium text-ink">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-mute">
                            {product.brand}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-mute">
                      {CATEGORY_LABELS[product.category]}
                    </td>
                    <td className="tnum px-4 py-3 font-medium">
                      {formatEGP(product.price)}
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        value={product.stock}
                        onChange={(event) =>
                          changeStock(product, event.target.value)
                        }
                        aria-label={`مخزون ${product.name}`}
                        className={cn(
                          "tnum h-9 w-20 rounded-md border border-transparent bg-cloud px-2 text-center text-sm outline-none focus:border-ink focus:bg-canvas",
                          product.stock === 0
                            ? "text-sale"
                            : product.stock <= 5
                              ? "text-sale"
                              : "text-ink",
                        )}
                      />
                    </td>
                    <td className="tnum px-4 py-3 text-mute">
                      {product.sales}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(product)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-cloud"
                          aria-label={`تعديل ${product.name}`}
                          title="تعديل"
                        >
                          <Pencil className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(product)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-mute transition-colors hover:bg-cloud hover:text-sale"
                          aria-label={`حذف ${product.name}`}
                          title="حذف"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-4 space-y-2 md:hidden">
            {filtered.map((product) => (
              <li key={product.id} className="border border-hairline-soft p-3">
                <div className="flex gap-3">
                  <div className="w-16 shrink-0">
                    <ProductImage
                      src={product.images[0]}
                      alt={product.name}
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium text-ink">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-mute">
                      {product.brand} · {CATEGORY_LABELS[product.category]}
                    </p>
                    <p className="tnum mt-1 text-sm font-medium">
                      {formatEGP(product.price)}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-hairline-soft pt-3">
                  <label className="flex items-center gap-2 text-[11px] text-mute">
                    المخزون
                    <input
                      type="number"
                      min={0}
                      value={product.stock}
                      onChange={(event) =>
                        changeStock(product, event.target.value)
                      }
                      aria-label={`مخزون ${product.name}`}
                      className={cn(
                        "tnum h-9 w-16 rounded-md border border-transparent bg-cloud px-2 text-center text-sm outline-none focus:border-ink focus:bg-canvas",
                        product.stock <= 5 ? "text-sale" : "text-ink",
                      )}
                    />
                  </label>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(product)}
                      className="flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-ink hover:bg-cloud"
                    >
                      <Pencil className="h-3.5 w-3.5" strokeWidth={1.75} />
                      تعديل
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleting(product)}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-mute hover:bg-cloud hover:text-sale"
                      aria-label={`حذف ${product.name}`}
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      <ProductFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        product={editing}
      />

      <Dialog
        open={Boolean(deleting)}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
      >
        <DialogContent className="p-6">
          <DialogTitle className="text-lg">حذف المنتج؟</DialogTitle>
          <DialogDescription className="mt-2">
            هتحذف «{deleting?.name}» نهائياً من المتجر، وهيتشال من سلات
            العملاء لو موجود فيها. الخطوة دي مش بتترجع.
          </DialogDescription>
          <div className="mt-5 flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setDeleting(null)}
            >
              إلغاء
            </Button>
            <Button className="flex-1" onClick={confirmDelete}>
              احذف المنتج
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
