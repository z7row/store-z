import { BadgeCheck, Banknote, RotateCcw, Truck } from "lucide-react";

const items = [
  { icon: BadgeCheck, title: "جديد ومستعمل مفحوص", desc: "حالة واضحة قبل الشراء" },
  { icon: Truck, title: "شحن لكل المحافظات", desc: "توصيل سريع وآمن" },
  { icon: Banknote, title: "الدفع عند الاستلام", desc: "أو فودافون كاش / إنستاباي" },
  { icon: RotateCcw, title: "استبدال خلال 14 يوم", desc: "للمنتجات المؤهلة" },
];

export function MobileTrustRow() {
  return (
    <section className="container-store border-t border-hairline-soft py-10">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cloud text-ink"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
            <div><h3 className="text-sm font-medium text-ink">{title}</h3><p className="mt-0.5 text-xs text-mute">{desc}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
