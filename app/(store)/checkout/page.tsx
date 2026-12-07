import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata: Metadata = {
  title: "إتمام الطلب",
  description: "أكمل بياناتك واختار طريقة الدفع. الدفع عند الاستلام متاح.",
};

export default function CheckoutPage() {
  return (
    <div className="container-store py-6 md:py-10">
      <nav aria-label="مسار التنقل" className="mb-3 text-xs text-mute">
        <Link href="/" className="hover:text-ink">
          الرئيسية
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">إتمام الطلب</span>
      </nav>
      <div className="mb-6 md:mb-8">
        <h1 className="type-h1">إتمام الطلب</h1>
        <p className="mt-1 text-sm text-mute">
          املأ البيانات، وإحنا هنكلمك لتأكيد الطلب قبل الشحن.
        </p>
      </div>
      <CheckoutForm />
    </div>
  );
}
