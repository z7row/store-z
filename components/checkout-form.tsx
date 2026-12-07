"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Banknote,
  ChevronDown,
  Landmark,
  Lock,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";
import { useStore, cartLines, cartSubtotal } from "@/lib/store";
import {
  DEFAULT_GOVERNORATE,
  FREE_SHIPPING_THRESHOLD,
  GOVERNORATES,
  shippingFeeFor,
} from "@/lib/governorates";
import { PAYMENT_LABELS, type PaymentMethod } from "@/lib/types";
import { cn, formatEGP, isValidEgyptianPhone } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Textarea } from "@/components/ui/input";
import { ProductImage } from "@/components/product-image";
import { EmptyState } from "@/components/empty-state";

const PAYMENT_OPTIONS: {
  value: PaymentMethod;
  icon: typeof Banknote;
  hint: string;
}[] = [
  {
    value: "cash",
    icon: Banknote,
    hint: "تدفع للمندوب لما الطلب يوصلك.",
  },
  {
    value: "vodafone_cash",
    icon: Smartphone,
    hint: "هنبعتلك رقم المحفظة بعد تأكيد الطلب.",
  },
  {
    value: "instapay",
    icon: Landmark,
    hint: "تحوّل على رقم إنستاباي بعد التأكيد.",
  },
];

export function CheckoutForm() {
  const router = useRouter();
  const hydrated = useStore((state) => state.hydrated);
  const cart = useStore((state) => state.cart);
  const products = useStore((state) => state.products);
  const createOrder = useStore((state) => state.createOrder);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [governorate, setGovernorate] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("cash");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const lines = cartLines(cart, products);
  const subtotal = cartSubtotal(cart, products);
  const gov = governorate || DEFAULT_GOVERNORATE;
  const shipping = shippingFeeFor(subtotal, gov);
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const regions = useMemo(() => {
    const map = new Map<string, typeof GOVERNORATES>();
    for (const item of GOVERNORATES) {
      const list = map.get(item.region) ?? [];
      list.push(item);
      map.set(item.region, list);
    }
    return Array.from(map.entries());
  }, []);

  function clearError(field: string) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function validate() {
    const next: Record<string, string> = {};
    if (name.trim().length < 3) next.name = "اكتب اسمك بالكامل (3 حروف على الأقل)";
    if (!isValidEgyptianPhone(phone)) {
      next.phone = "رقم موبايل مصري غير صحيح — 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015";
    }
    if (!governorate) next.governorate = "اختار المحافظة";
    if (address.trim().length < 10) {
      next.address = "اكتب العنوان بالتفصيل: الشارع والعمارة والدور";
    }
    return next;
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("راجع البيانات الناقصة");
      const firstField = ["name", "phone", "governorate", "address"].find(
        (field) => nextErrors[field],
      );
      if (firstField) {
        const element = document.getElementById(firstField);
        element?.scrollIntoView({ behavior: "smooth", block: "center" });
        element?.focus({ preventScroll: true });
      }
      return;
    }

    setSubmitting(true);
    const order = createOrder({
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        governorate,
        address: address.trim(),
        notes: notes.trim() || undefined,
      },
      paymentMethod: payment,
      shippingFee: shipping,
    });

    if (!order) {
      setSubmitting(false);
      toast.error("السلة فاضية أو الكمية خلصت");
      return;
    }

    toast.success("تم إنشاء الطلب", {
      description: `رقم الطلب ${order.id}`,
    });
    router.push(`/checkout/confirmation/${order.id}`);
  }

  if (!hydrated) {
    return (
      <div className="container-store py-10">
        <div className="h-8 w-48 animate-pulse bg-cloud" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-14 animate-pulse bg-cloud" />
            ))}
          </div>
          <div className="h-80 animate-pulse bg-cloud" />
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-store py-10">
        <EmptyState
          icon={ShoppingBag}
          title="مفيش حاجة في السلة"
          description="ضيف منتج أو اتنين الأول، وبعدين كمّل الطلب من هنا."
          action={
            <Button asChild>
              <Link href="/products">تسوق المنتجات</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-12">
        <div>
          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-lg font-medium text-ink">
              بيانات التوصيل
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="name">الاسم بالكامل</Label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearError("name");
                  }}
                  placeholder="مثال: أحمد مصطفى"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                <span id="name-error">
                  <FieldError>{errors.name}</FieldError>
                </span>
              </div>

              <div>
                <Label htmlFor="phone">رقم الموبايل</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(event) => {
                    setPhone(
                      event.target.value.replace(/[^\d]/g, "").slice(0, 11),
                    );
                    clearError("phone");
                  }}
                  placeholder="01xxxxxxxxx"
                  className="text-start"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : "phone-hint"}
                />
                <span id="phone-error">
                  <FieldError>{errors.phone}</FieldError>
                </span>
                {!errors.phone && (
                  <p id="phone-hint" className="mt-1.5 text-[11px] text-mute">
                    11 رقم — هنكلمك عليه لتأكيد الطلب
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="governorate">المحافظة</Label>
                <div className="relative">
                  <select
                    id="governorate"
                    name="governorate"
                    value={governorate}
                    onChange={(event) => {
                      setGovernorate(event.target.value);
                      clearError("governorate");
                    }}
                    aria-invalid={Boolean(errors.governorate)}
                    aria-describedby={
                      errors.governorate ? "governorate-error" : undefined
                    }
                    className={cn(
                      "h-12 w-full appearance-none rounded-md border border-transparent bg-cloud px-4 pe-10 text-base outline-none transition-colors focus:border-ink focus:bg-canvas",
                      governorate ? "text-ink" : "text-mute",
                    )}
                  >
                    <option value="">اختار المحافظة</option>
                    {regions.map(([region, items]) => (
                      <optgroup key={region} label={region}>
                        {items.map((item) => (
                          <option key={item.name} value={item.name}>
                            {item.name} — {formatEGP(item.fee)}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </div>
                <span id="governorate-error">
                  <FieldError>{errors.governorate}</FieldError>
                </span>
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="address">العنوان بالتفصيل</Label>
                <Textarea
                  id="address"
                  name="address"
                  autoComplete="street-address"
                  value={address}
                  onChange={(event) => {
                    setAddress(event.target.value);
                    clearError("address");
                  }}
                  placeholder="الشارع، رقم العمارة، الدور، علامة مميزة"
                  rows={3}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? "address-error" : undefined}
                />
                <span id="address-error">
                  <FieldError>{errors.address}</FieldError>
                </span>
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="notes">
                  ملاحظات <span className="font-normal text-mute">(اختياري)</span>
                </Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="أي تفاصيل تساعد المندوب؟"
                  rows={2}
                />
              </div>
            </div>
          </section>

          <section className="mt-8 border-t border-hairline-soft pt-6" aria-labelledby="payment-heading">
            <h2 id="payment-heading" className="text-lg font-medium text-ink">
              طريقة الدفع
            </h2>
            <fieldset className="mt-4 grid gap-2">
              <legend className="sr-only">اختار طريقة الدفع</legend>
              {PAYMENT_OPTIONS.map((option) => {
                const active = payment === option.value;
                return (
                  <label
                    key={option.value}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-md border p-4 transition-colors",
                      active
                        ? "border-ink bg-cloud"
                        : "border-hairline hover:border-ink",
                    )}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={option.value}
                      checked={active}
                      onChange={() => setPayment(option.value)}
                      className="sr-only"
                    />
                    <option.icon
                      className="h-5 w-5 shrink-0 text-ink"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    <span className="flex-1">
                      <span className="block text-sm font-medium text-ink">
                        {PAYMENT_LABELS[option.value]}
                      </span>
                      <span className="mt-0.5 block text-xs text-mute">
                        {option.hint}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border",
                        active ? "border-ink" : "border-hairline",
                      )}
                      aria-hidden
                    >
                      {active && (
                        <span className="h-2.5 w-2.5 rounded-full bg-ink" />
                      )}
                    </span>
                  </label>
                );
              })}
            </fieldset>
          </section>

          <p className="mt-4 flex items-start gap-2 text-xs text-mute">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            بياناتك بتُستخدم لتأكيد الطلب والتوصيل بس. مفيش حسابات ولا بيانات
            بتتخزن على سيرفر.
          </p>
        </div>

        <aside
          className="border border-hairline-soft p-5 lg:sticky lg:top-24"
          aria-labelledby="summary-heading"
        >
          <h2 id="summary-heading" className="text-base font-medium text-ink">
            ملخص الطلب
          </h2>

          <ul className="mt-4 divide-y divide-hairline-soft border-y border-hairline-soft">
            {lines.map(({ item, product }) => (
              <li
                key={`${item.productId}-${item.size}-${item.color}`}
                className="flex gap-3 py-3"
              >
                <div className="w-16 shrink-0">
                  <ProductImage
                    src={product.images[0]}
                    alt={product.name}
                    sizes="64px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-medium text-ink">
                    {product.name}
                  </p>
                  <p className="mt-0.5 text-xs text-mute">
                    مقاس {item.size} · {item.color} · ×{item.quantity}
                  </p>
                </div>
                <span className="tnum shrink-0 text-sm font-medium">
                  {formatEGP(product.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          {remaining > 0 && (
            <div className="mt-4">
              <p className="text-xs text-mute">
                ضيف {formatEGP(remaining)} وتاخد شحن مجاني
              </p>
              <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-cloud">
                <div
                  className="h-full bg-ink transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-mute">المجموع</dt>
              <dd className="tnum font-medium">{formatEGP(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">
                الشحن
                {governorate ? ` — ${governorate}` : " (تقديري للقاهرة)"}
              </dt>
              <dd className="tnum font-medium">
                {shipping === 0 ? "مجاني" : formatEGP(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-hairline-soft pt-3 text-base">
              <dt className="font-medium">الإجمالي</dt>
              <dd className="tnum font-medium">{formatEGP(total)}</dd>
            </div>
          </dl>

          <Button type="submit" className="mt-5 w-full" disabled={submitting}>
            {submitting ? "بيتم إنشاء الطلب..." : `تأكيد الطلب — ${formatEGP(total)}`}
          </Button>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-mute">
            بالضغط على تأكيد الطلب، أنت موافق على{" "}
            <Link href="/returns" className="underline underline-offset-4">
              سياسة الاستبدال
            </Link>
            .
          </p>
        </aside>
      </div>
    </form>
  );
}
