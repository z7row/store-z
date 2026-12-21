import type { Metadata } from "next";
import Link from "next/link";
import { Banknote, Clock, MessageCircle, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/utils";

export const metadata: Metadata = { title: "الشحن والاسترجاع", description: "سياسة الشحن والتوصيل والاستبدال لمتجر الموبايلات." };

const REGION_FEES = [
  { region: "القاهرة الكبرى", fee: "60 — 65 ج.م" },
  { region: "الدلتا والإسكندرية", fee: "70 ج.م" },
  { region: "مدن القناة", fee: "75 ج.م" },
  { region: "شمال الصعيد", fee: "75 — 90 ج.م" },
  { region: "جنوب الصعيد", fee: "95 — 110 ج.م" },
  { region: "المدن الساحلية", fee: "120 — 140 ج.م" },
];

export default function MobileReturnsPage() {
  return (
    <div className="container-store py-8 md:py-12">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="مسار التنقل" className="mb-3 text-xs text-mute"><Link href="/mobile_store" className="hover:text-ink">الرئيسية</Link><span className="mx-1.5">/</span><span className="text-ink">الشحن والاسترجاع</span></nav>
        <h1 className="type-h1">الشحن والاسترجاع</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-mute">كل حاجة محتاج تعرفها عن توصيل طلبك، وفحص الأجهزة المستعملة، والاستبدال.</p>

        <section id="shipping" className="mt-8 scroll-mt-24">
          <div className="flex items-center gap-2"><Truck className="h-5 w-5" strokeWidth={1.75} /><h2 className="type-h2">الشحن والتوصيل</h2></div>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-mute"><p>بنشحن لكل محافظات مصر خلال <span className="font-medium text-ink">2 لـ 5 أيام عمل</span> حسب المحافظة.</p><p>الشحن <span className="font-medium text-ink">مجاني للطلبات فوق 3,000 ج.م</span>، ورسوم الشحن بتظهر قبل تأكيد الطلب.</p></div>
          <div className="mt-5 overflow-hidden border border-hairline-soft"><table className="w-full text-sm"><thead><tr className="bg-cloud text-ink"><th className="px-4 py-3 text-start font-medium">المنطقة</th><th className="px-4 py-3 text-start font-medium">رسوم الشحن</th></tr></thead><tbody>{REGION_FEES.map((row) => <tr key={row.region} className="border-t border-hairline-soft"><td className="px-4 py-3 text-ink">{row.region}</td><td className="tnum px-4 py-3 text-mute">{row.fee}</td></tr>)}</tbody></table></div>
        </section>

        <section className="mt-10 border-t border-hairline-soft pt-8">
          <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" strokeWidth={1.75} /><h2 className="type-h2">جديد ومستعمل</h2></div>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-mute"><p>الأجهزة الجديدة بتكون بالمواصفات المعلنة. الأجهزة المستعملة بتتفحص قبل العرض، وبتوضح الحالة والمواصفات والملحقات في صفحة المنتج.</p><p>لو حابب صور إضافية أو تقرير فحص لجهاز معين، ابعتلنا رقم المنتج على واتساب وهنبعتك كل التفاصيل.</p></div>
        </section>

        <section className="mt-10 border-t border-hairline-soft pt-8">
          <div className="flex items-center gap-2"><RotateCcw className="h-5 w-5" strokeWidth={1.75} /><h2 className="type-h2">الاستبدال والاسترجاع</h2></div>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-mute"><p>تقدر تطلب استبدال خلال <span className="font-medium text-ink">14 يوم</span> من الاستلام، بشرط إن المنتج بحالته الأصلية والتاج لسه موجود.</p><ul className="list-disc space-y-1.5 ps-5"><li>استبدال مجالي أول مرة للمنتجات المؤهلة.</li><li>المنتجات عليها عروض خاصة ممكن تكون غير قابلة للاسترجاع.</li><li>الأجهزة المستعملة بتستبدل في حالة وجود عطل مش معلن وقت الشراء.</li></ul></div>
        </section>

        <section className="mt-10 border-t border-hairline-soft pt-8">
          <div className="flex items-center gap-2"><Banknote className="h-5 w-5" strokeWidth={1.75} /><h2 className="type-h2">الدفع</h2></div>
          <p className="mt-4 text-sm leading-relaxed text-mute">الدفع عند الاستلام متاح في كل المحافظات. كمان تقدر تدفع بفودافون كاش أو إنستاباي.</p>
        </section>

        <section className="mt-10 border-t border-hairline-soft pt-8">
          <div className="flex items-center gap-2"><Clock className="h-5 w-5" strokeWidth={1.75} /><h2 className="type-h2">محتاج مساعدة؟</h2></div>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink underline underline-offset-4"><MessageCircle className="h-4 w-4" strokeWidth={1.75} /> كلمنا على واتساب</a>
        </section>
      </div>
    </div>
  );
}
