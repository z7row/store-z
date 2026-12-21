"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Banknote, ChevronDown, Landmark, ShoppingBag, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { useMobileStore, cartLines, cartSubtotal } from "@/lib/mobile/store";
import { DEFAULT_GOVERNORATE, FREE_SHIPPING_THRESHOLD, GOVERNORATES, shippingFeeFor } from "@/lib/governorates";
import { PAYMENT_LABELS, type PaymentMethod } from "@/lib/mobile/types";
import { cn, formatEGP, isValidEgyptianPhone } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Textarea } from "@/components/ui/input";
import { ProductImage } from "@/components/product-image";
import { EmptyState } from "@/components/empty-state";

const PAYMENT_OPTIONS: { value: PaymentMethod; icon: typeof Banknote; hint: string }[] = [
  { value: "cash", icon: Banknote, hint: "تدفع للمندوب لما الطلب يوصلك." },
  { value: "vodafone_cash", icon: Smartphone, hint: "هنبعتلك رقم المحفظة بعد تأكيد الطلب." },
  { value: "instapay", icon: Landmark, hint: "تحوّل على رقم إنستاباي بعد التأكيد." },
];

export function MobileCheckoutForm() {
  const router = useRouter();
  const hydrated = useMobileStore((state) => state.hydrated);
  const cart = useMobileStore((state) => state.cart);
  const products = useMobileStore((state) => state.products);
  const createOrder = useMobileStore((state) => state.createOrder);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [governorate, setGovernorate] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("cash");
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    setErrors((current) => { if (!current[field]) return current; const next = { ...current }; delete next[field]; return next; });
  }
  function validate() {
    const next: Record<string, string> = {};
    if (name.trim().length < 3) next.name = "اكتب اسمك بالكامل";
    if (!isValidEgyptianPhone(phone)) next.phone = "رقم موبايل مصري غير صحيح";
    if (!governorate) next.governorate = "اختار المحافظة";
    if (address.trim().length < 10) next.address = "اكتب العنوان بالتفصيل";
    return next;
  }
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("راجع البيانات الناقصة");
      const first = ["name", "phone", "governorate", "address"].find((field) => nextErrors[field]);
      if (first) { const el = document.getElementById(first); el?.scrollIntoView({ behavior: "smooth", block: "center" }); el?.focus({ preventScroll: true }); }
      return;
    }
    const order = createOrder({ customer: { name: name.trim(), phone: phone.trim(), governorate, address: address.trim(), notes: notes.trim() || undefined }, paymentMethod: payment, shippingFee: shipping });
    if (!order) { toast.error("السلة فاضية أو الكمية خلصت"); return; }
    toast.success("تم إنشاء الطلب", { description: `رقم الطلب ${order.id}` });
    router.push(`/mobile_store/checkout/confirmation/${order.id}`);
  }

  if (!hydrated) return <div className="container-store py-10"><div className="h-8 w-48 animate-pulse bg-cloud" /></div>;
  if (lines.length === 0) return <div className="container-store py-10"><EmptyState icon={ShoppingBag} title="مفيش حاجة في السلة" description="ضيف منتج الأول وبعدين كمّل الطلب." action={<Button asChild><Link href="/mobile_store/products">تسوق المنتجات</Link></Button>} /></div>;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-12">
        <div>
          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-lg font-medium text-ink">بيانات التوصيل</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="name">الاسم بالكامل</Label>
                <Input id="name" autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); clearError("name"); }} placeholder="مثال: أحمد مصطفى" aria-invalid={Boolean(errors.name)} />
                <FieldError>{errors.name}</FieldError>
              </div>
              <div>
                <Label htmlFor="phone">رقم الموبايل</Label>
                <Input id="phone" type="tel" inputMode="numeric" autoComplete="tel" dir="ltr" value={phone} onChange={(e) => { setPhone(e.target.value.replace(/[^\d]/g, "").slice(0, 11)); clearError("phone"); }} placeholder="01xxxxxxxxx" className="text-start" aria-invalid={Boolean(errors.phone)} />
                <FieldError>{errors.phone}</FieldError>
              </div>
              <div>
                <Label htmlFor="governorate">المحافظة</Label>
                <div className="relative">
                  <select id="governorate" value={governorate} onChange={(e) => { setGovernorate(e.target.value); clearError("governorate"); }} className={cn("h-12 w-full appearance-none rounded-md border border-transparent bg-cloud px-4 pe-10 text-base outline-none focus:border-ink focus:bg-canvas", governorate ? "text-ink" : "text-mute")}>
                    <option value="">اختار المحافظة</option>
                    {regions.map(([region, items]) => <optgroup key={region} label={region}>{items.map((item) => <option key={item.name} value={item.name}>{item.name} — {formatEGP(item.fee)}</option>)}</optgroup>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink" strokeWidth={1.75} aria-hidden />
                </div>
                <FieldError>{errors.governorate}</FieldError>
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address">العنوان بالتفصيل</Label>
                <Input id="address" autoComplete="street-address" value={address} onChange={(e) => { setAddress(e.target.value); clearError("address"); }} placeholder="الشارع، العمارة، الدور" aria-invalid={Boolean(errors.address)} />
                <FieldError>{errors.address}</FieldError>
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="notes">ملاحظات (اختياري)</Label>
                <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="أي ملاحظة للتوصيل..." rows={3} />
              </div>
            </div>
          </section>

          <section aria-labelledby="payment-heading" className="mt-10">
            <h2 id="payment-heading" className="text-lg font-medium text-ink">طريقة الدفع</h2>
            <div className="mt-4 space-y-2">
              {PAYMENT_OPTIONS.map(({ value, icon: Icon, hint }) => (
                <label key={value} className={cn("flex cursor-pointer items-start gap-3 border p-4 transition-colors", payment === value ? "border-ink bg-cloud/40" : "border-hairline-soft hover:border-hairline")}>
                  <input type="radio" name="payment" value={value} checked={payment === value} onChange={() => setPayment(value)} className="mt-1 h-4 w-4 accent-ink" />
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ink" strokeWidth={1.75} />
                  <span className="flex-1"><span className="block text-sm font-medium text-ink">{PAYMENT_LABELS[value]}</span><span className="mt-0.5 block text-xs text-mute">{hint}</span></span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="border border-hairline-soft p-5 lg:sticky lg:top-20">
          <h2 className="text-base font-medium text-ink">ملخص الطلب</h2>
          <ul className="mt-4 space-y-3 divide-y divide-hairline-soft">
            {lines.map(({ item, product }) => (
              <li key={`${item.productId}-${item.spec}-${item.color}`} className="flex gap-3 pt-3 first:pt-0">
                <div className="w-14 shrink-0"><ProductImage src={product.images[0]} alt={product.name} sizes="56px" fit="contain" /></div>
                <div className="min-w-0 flex-1"><p className="line-clamp-1 text-sm font-medium text-ink">{product.name}</p><p className="text-xs text-mute">{item.spec} · {item.color} · ×{item.quantity}</p></div>
                <span className="tnum text-sm">{formatEGP(product.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-hairline-soft pt-4">
            <p className="text-xs text-mute">{remaining > 0 ? `ضيف ${formatEGP(remaining)} كمان وتاخد شحن مجاني` : "شحن مجاني على الطلب ده"}</p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-cloud"><div className="h-full bg-ink transition-all" style={{ width: `${progress}%` }} /></div>
          </div>
          <dl className="mt-4 space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-mute">المجموع</dt><dd className="tnum">{formatEGP(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-mute">الشحن</dt><dd className="tnum">{shipping === 0 ? "مجاني" : formatEGP(shipping)}</dd></div>
            <div className="flex justify-between border-t border-hairline-soft pt-2 text-base font-medium"><dt>الإجمالي</dt><dd className="tnum">{formatEGP(total)}</dd></div>
          </dl>
          <Button type="submit" className="mt-5 w-full">تأكيد الطلب</Button>
        </div>
      </div>
    </form>
  );
}
