import { RotateCcw, ShieldCheck, Truck } from "lucide-react";

const ITEMS = [
  {
    icon: Truck,
    title: "شحن سريع",
    desc: "لكل المحافظات خلال 2 لـ 5 أيام عمل.",
  },
  {
    icon: RotateCcw,
    title: "استبدال خلال 14 يوم",
    desc: "لو المقاس مش مظبوط، بنستبدله بسهولة.",
  },
  {
    icon: ShieldCheck,
    title: "دفع آمن",
    desc: "عند الاستلام أو أونلاين، زي ما تحب.",
  },
];

export function TrustRow() {
  return (
    <section className="border-y border-hairline-soft bg-cloud">
      <div className="container-store grid gap-6 py-10 sm:grid-cols-3 sm:gap-4 md:py-12">
        {ITEMS.map((item, index) => (
          <div
            key={item.title}
            className={
              index > 0
                ? "flex items-start gap-3 sm:border-s sm:border-hairline sm:ps-6"
                : "flex items-start gap-3"
            }
          >
            <item.icon
              className="mt-0.5 h-5 w-5 shrink-0 text-ink"
              strokeWidth={1.75}
              aria-hidden
            />
            <div>
              <h3 className="text-sm font-medium text-ink">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-mute">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
