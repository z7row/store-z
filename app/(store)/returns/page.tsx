import type { Metadata } from "next";
import Link from "next/link";
import {
  Banknote,
  Clock,
  MessageCircle,
  RotateCcw,
  Truck,
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/utils";

export const metadata: Metadata = {
  title: "الشحن والاسترجاع",
  description:
    "سياسة الشحن والتوصيل والاستبدال والاسترجاع في Store x. شحن لكل المحافظات واستبدال خلال 14 يوم.",
};

const REGION_FEES = [
  { region: "القاهرة الكبرى", fee: "60 — 65 ج.م" },
  { region: "الدلتا والإسكندرية", fee: "70 ج.م" },
  { region: "مدن القناة", fee: "75 ج.م" },
  { region: "شمال الصعيد", fee: "75 — 90 ج.م" },
  { region: "جنوب الصعيد", fee: "95 — 110 ج.م" },
  { region: "المدن الساحلية", fee: "120 — 140 ج.م" },
];

export default function ReturnsPage() {
  return (
    <div className="container-store py-8 md:py-12">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="مسار التنقل" className="mb-3 text-xs text-mute">
          <Link href="/" className="hover:text-ink">
            الرئيسية
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-ink">الشحن والاسترجاع</span>
        </nav>

        <h1 className="type-h1">الشحن والاسترجاع</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-mute">
          كل حاجة محتاج تعرفها عن توصيل طلبك، والاستبدال لو المقاس مش مظبوط.
        </p>

        <section id="shipping" className="mt-8 scroll-mt-24">
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5" strokeWidth={1.75} />
            <h2 className="type-h2">الشحن والتوصيل</h2>
          </div>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-mute">
            <p>
              بنشحن لكل محافظات مصر. الطلب بيوصل خلال{" "}
              <span className="font-medium text-ink">2 لـ 5 أيام عمل</span> حسب
              المحافظة، وأيام الجمعة والعطلات مش بتتحسب.
            </p>
            <p>
              الشحن{" "}
              <span className="font-medium text-ink">مجاني للطلبات فوق 3,000 ج.م</span>
              . أقل من كده، رسوم الشحن بتتحدد حسب المحافظة وبتظهر قبل تأكيد
              الطلب.
            </p>
          </div>

          <div className="mt-5 overflow-hidden border border-hairline-soft">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-cloud text-ink">
                  <th className="px-4 py-3 text-start font-medium">المنطقة</th>
                  <th className="px-4 py-3 text-start font-medium">رسوم الشحن</th>
                </tr>
              </thead>
              <tbody>
                {REGION_FEES.map((row) => (
                  <tr key={row.region} className="border-t border-hairline-soft">
                    <td className="px-4 py-3 text-ink">{row.region}</td>
                    <td className="tnum px-4 py-3 text-mute">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 border-t border-hairline-soft pt-8">
          <div className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5" strokeWidth={1.75} />
            <h2 className="type-h2">الاستبدال والاسترجاع</h2>
          </div>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-mute">
            <p>
              تقدر تستبدل أو ترجّع خلال{" "}
              <span className="font-medium text-ink">14 يوم</span> من استلام
              الطلب، بشرط إن المنتج بحالته الأصلية، مش مستخدم، والتاج لسه
              موجود.
            </p>
            <ul className="list-disc space-y-1.5 ps-5">
              <li>استبدال المقاس مجاني أول مرة.</li>
              <li>المصاريف بتتحدد حسب المحافظة لو الاستبدال متكرر.</li>
              <li>المنتجات اللي عليها عروض خاصة ممكن تكون غير قابلة للاسترجاع.</li>
            </ul>
            <p>
              عشان تبدأ استبدال، ابعتلنا رقم الطلب وصورة المنتج على واتساب،
              وهنرتب معاك المندوب.
            </p>
          </div>
        </section>

        <section className="mt-10 border-t border-hairline-soft pt-8">
          <div className="flex items-center gap-2">
            <Banknote className="h-5 w-5" strokeWidth={1.75} />
            <h2 className="type-h2">الدفع</h2>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-mute">
            الدفع عند الاستلام متاح في كل المحافظات. كمان تقدر تدفع بفودافون كاش
            أو إنستاباي، وهنبعتلك تفاصيل التحويل بعد تأكيد الطلب بالتليفون.
          </p>
        </section>

        <section className="mt-10 border-t border-hairline-soft pt-8">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5" strokeWidth={1.75} />
            <h2 className="type-h2">التواصل</h2>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-mute">
            خدمة العملاء شغالة كل يوم من 10 صباحاً لـ 10 مساءً.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-charcoal"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
            كلمنا على واتساب
          </a>
        </section>
      </div>
    </div>
  );
}
