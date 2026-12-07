import { Banknote, RotateCcw, Truck } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-cloud text-ink">
      <div className="container-store flex h-9 items-center justify-center gap-4 text-[11px] font-medium sm:gap-6 sm:text-xs">
        <span className="flex items-center gap-1.5">
          <Truck className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          شحن لكل المحافظات
        </span>
        <span className="h-3 w-px bg-hairline" aria-hidden />
        <span className="flex items-center gap-1.5">
          <Banknote className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          الدفع عند الاستلام
        </span>
        <span className="hidden h-3 w-px bg-hairline sm:block" aria-hidden />
        <span className="hidden items-center gap-1.5 sm:flex">
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          استبدال خلال 14 يوم
        </span>
      </div>
    </div>
  );
}
