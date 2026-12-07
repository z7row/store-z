"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { PRODUCT_IMAGE_OPTIONS, BLUR_DATA_URL } from "@/lib/images";
import {
  CATEGORY_LABELS,
  CATEGORY_SLUGS,
  type Category,
  type Product,
  type ProductInput,
} from "@/lib/types";
import { cn, slugify } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldError, Input, Label, Textarea } from "@/components/ui/input";

const SHOE_SIZES = ["40", "41", "42", "43", "44", "45", "46"];
const CLOTHING_SIZES = ["S", "M", "L", "XL", "XXL"];

const COLOR_PALETTE = [
  { name: "أسود", hex: "#111111" },
  { name: "أبيض", hex: "#ffffff" },
  { name: "رمادي", hex: "#707072" },
  { name: "رمادي فاتح", hex: "#9e9ea0" },
  { name: "بيج", hex: "#e5e5e5" },
  { name: "فحمي", hex: "#39393b" },
  { name: "زيتي", hex: "#0a7281" },
];

export function ProductFormDialog({
  open,
  onOpenChange,
  product,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
}) {
  const products = useStore((state) => state.products);
  const addProduct = useStore((state) => state.addProduct);
  const updateProduct = useStore((state) => state.updateProduct);

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [idInput, setIdInput] = useState("");
  const [category, setCategory] = useState<Category>("sneakers");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [stock, setStock] = useState("10");
  const [description, setDescription] = useState("");
  const [sizes, setSizes] = useState<string[]>(["42", "43", "44"]);
  const [colors, setColors] = useState<string[]>(["أسود"]);
  const [images, setImages] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setSaving(false);
    if (product) {
      setName(product.name);
      setBrand(product.brand);
      setIdInput(product.id);
      setCategory(product.category);
      setPrice(String(product.price));
      setOldPrice(product.oldPrice ? String(product.oldPrice) : "");
      setStock(String(product.stock));
      setDescription(product.description);
      setSizes(product.sizes);
      setColors(product.colors.map((color) => color.name));
      setImages(product.images);
    } else {
      setName("");
      setBrand("");
      setIdInput("");
      setCategory("sneakers");
      setPrice("");
      setOldPrice("");
      setStock("10");
      setDescription("");
      setSizes(["42", "43", "44"]);
      setColors(["أسود"]);
      setImages([]);
    }
  }, [open, product]);

  function changeCategory(next: Category) {
    setCategory(next);
    setSizes(next === "sneakers" ? ["42", "43", "44"] : ["M", "L"]);
  }

  function toggleSize(size: string) {
    setSizes((current) =>
      current.includes(size)
        ? current.filter((item) => item !== size)
        : [...current, size],
    );
  }

  function toggleColor(name: string) {
    setColors((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  }

  function toggleImage(image: string) {
    setImages((current) => {
      if (current.includes(image)) {
        return current.filter((item) => item !== image);
      }
      if (current.length >= 3) {
        toast.error("أقصى عدد صور للمنتج 3");
        return current;
      }
      return [...current, image];
    });
  }

  function validate() {
    const next: Record<string, string> = {};
    if (name.trim().length < 3) next.name = "اسم المنتج لازم يكون 3 حروف على الأقل";
    if (!brand.trim()) next.brand = "اكتب اسم الماركة";
    if (!price || Number(price) <= 0) next.price = "السعر لازم يكون أكبر من صفر";
    if (oldPrice && Number(oldPrice) <= Number(price)) {
      next.oldPrice = "السعر القديم لازم يكون أكبر من السعر الحالي";
    }
    if (stock === "" || Number(stock) < 0) next.stock = "المخزون لازم يكون صفر أو أكتر";
    if (description.trim().length < 10) {
      next.description = "اكتب وصف قصير (10 حروف على الأقل)";
    }
    if (sizes.length === 0) next.sizes = "اختار مقاس واحد على الأقل";
    if (colors.length === 0) next.colors = "اختار لون واحد على الأقل";
    if (images.length === 0) next.images = "اختار صورة واحدة على الأقل";
    if (!product && idInput.trim()) {
      const id = slugify(idInput);
      if (!id) next.idInput = "المعرّف لازم يكون حروف إنجليزي أو أرقام";
      else if (products.some((item) => item.id === id)) {
        next.idInput = "المعرّف ده مستخدم بالفعل";
      }
    }
    return next;
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("راجع البيانات الناقصة");
      return;
    }

    setSaving(true);
    const palette = COLOR_PALETTE.filter((color) =>
      colors.includes(color.name),
    );
    const payload: ProductInput = {
      name: name.trim(),
      brand: brand.trim(),
      category,
      price: Math.round(Number(price)),
      oldPrice: oldPrice ? Math.round(Number(oldPrice)) : undefined,
      stock: Math.max(0, Math.round(Number(stock))),
      description: description.trim(),
      sizes,
      colors: palette,
      images,
    };

    if (product) {
      updateProduct(product.id, payload);
      toast.success("تم تحديث المنتج", { description: name.trim() });
    } else {
      const desiredId = slugify(idInput);
      addProduct(desiredId ? { ...payload, id: desiredId } : payload);
      toast.success("تم إضافة المنتج", { description: name.trim() });
    }
    setSaving(false);
    onOpenChange(false);
  }

  const sizeOptions = category === "sneakers" ? SHOE_SIZES : CLOTHING_SIZES;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-24px)] max-w-2xl overflow-hidden p-0">
        <div className="border-b border-hairline-soft p-5 pe-14">
          <DialogTitle className="text-lg">
            {product ? "تعديل منتج" : "إضافة منتج"}
          </DialogTitle>
          <DialogDescription className="mt-1">
            البيانات بتتحفظ في المتصفح وبتظهر في المتجر فوراً.
          </DialogDescription>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-5 overflow-y-auto p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="product-name">اسم المنتج</Label>
                <Input
                  id="product-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="مثال: سنيكرز ريفو إير فلو"
                  aria-invalid={Boolean(errors.name)}
                />
                <FieldError>{errors.name}</FieldError>
              </div>

              <div>
                <Label htmlFor="product-brand">الماركة</Label>
                <Input
                  id="product-brand"
                  value={brand}
                  onChange={(event) => setBrand(event.target.value)}
                  placeholder="RIVO"
                  aria-invalid={Boolean(errors.brand)}
                />
                <FieldError>{errors.brand}</FieldError>
              </div>

              <div>
                <Label htmlFor="product-category">القسم</Label>
                <select
                  id="product-category"
                  value={category}
                  onChange={(event) =>
                    changeCategory(event.target.value as Category)
                  }
                  className="h-12 w-full rounded-md border border-transparent bg-cloud px-4 text-base text-ink outline-none focus:border-ink focus:bg-canvas"
                >
                  {CATEGORY_SLUGS.map((slug) => (
                    <option key={slug} value={slug}>
                      {CATEGORY_LABELS[slug]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="product-price">السعر (ج.م)</Label>
                <Input
                  id="product-price"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  placeholder="1450"
                  aria-invalid={Boolean(errors.price)}
                />
                <FieldError>{errors.price}</FieldError>
              </div>

              <div>
                <Label htmlFor="product-old-price">
                  السعر قبل الخصم{" "}
                  <span className="font-normal text-mute">(اختياري)</span>
                </Label>
                <Input
                  id="product-old-price"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={oldPrice}
                  onChange={(event) => setOldPrice(event.target.value)}
                  placeholder="1750"
                  aria-invalid={Boolean(errors.oldPrice)}
                />
                <FieldError>{errors.oldPrice}</FieldError>
              </div>

              <div>
                <Label htmlFor="product-stock">المخزون</Label>
                <Input
                  id="product-stock"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={stock}
                  onChange={(event) => setStock(event.target.value)}
                  aria-invalid={Boolean(errors.stock)}
                />
                <FieldError>{errors.stock}</FieldError>
              </div>

              {!product && (
                <div>
                  <Label htmlFor="product-id">
                    معرّف اللينك{" "}
                    <span className="font-normal text-mute">(اختياري)</span>
                  </Label>
                  <Input
                    id="product-id"
                    dir="ltr"
                    value={idInput}
                    onChange={(event) => setIdInput(event.target.value)}
                    placeholder="rivo-air-flo"
                    className="text-start"
                    aria-invalid={Boolean(errors.idInput)}
                  />
                  <FieldError>{errors.idInput}</FieldError>
                </div>
              )}

              <div className="sm:col-span-2">
                <Label htmlFor="product-description">الوصف</Label>
                <Textarea
                  id="product-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="وصف قصير للمنتج والخامة والمقاس..."
                  rows={3}
                  aria-invalid={Boolean(errors.description)}
                />
                <FieldError>{errors.description}</FieldError>
              </div>
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-ink">
                الصور{" "}
                <span className="font-normal text-mute">
                  (اختار لحد 3 — الصورة الأولى هي الرئيسية)
                </span>
              </legend>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {PRODUCT_IMAGE_OPTIONS.map((image) => {
                  const index = images.indexOf(image);
                  const selected = index >= 0;
                  return (
                    <button
                      key={image}
                      type="button"
                      onClick={() => toggleImage(image)}
                      aria-pressed={selected}
                      aria-label={`اختيار صورة ${image.split("/").pop()}`}
                      className={cn(
                        "relative aspect-square overflow-hidden border-2 bg-cloud transition-colors",
                        selected
                          ? "border-ink"
                          : "border-transparent hover:border-hairline",
                      )}
                    >
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="120px"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                        className="object-cover"
                      />
                      {selected && (
                        <span className="absolute end-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] font-medium text-canvas">
                          {index + 1}
                        </span>
                      )}
                      {selected && (
                        <span className="absolute inset-0 border-2 border-ink" />
                      )}
                    </button>
                  );
                })}
              </div>
              <FieldError>{errors.images}</FieldError>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-ink">
                المقاسات
              </legend>
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map((size) => {
                  const active = sizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      aria-pressed={active}
                      className={cn(
                        "tnum inline-flex h-9 min-w-10 items-center justify-center rounded-full border px-3 text-sm font-medium transition-colors",
                        active
                          ? "border-ink bg-ink text-canvas"
                          : "border-hairline text-ink hover:border-ink",
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              <FieldError>{errors.sizes}</FieldError>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-ink">
                الألوان
              </legend>
              <div className="flex flex-wrap gap-2">
                {COLOR_PALETTE.map((color) => {
                  const active = colors.includes(color.name);
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => toggleColor(color.name)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-medium transition-colors",
                        active
                          ? "border-ink bg-cloud text-ink"
                          : "border-hairline text-mute hover:border-ink hover:text-ink",
                      )}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-hairline"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                      {active && (
                        <Check className="h-3 w-3" strokeWidth={2} />
                      )}
                    </button>
                  );
                })}
              </div>
              <FieldError>{errors.colors}</FieldError>
            </fieldset>
          </div>

          <div className="flex shrink-0 gap-2 border-t border-hairline-soft p-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              إلغاء
            </Button>
            <Button type="submit" className="flex-1" disabled={saving}>
              {saving && (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
              )}
              {product ? "حفظ التعديلات" : "إضافة المنتج"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
