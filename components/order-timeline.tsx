import {
  BadgeCheck,
  ClipboardList,
  PackageCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import {
  ORDER_STATUS_FLOW,
  ORDER_STATUS_LABELS,
  type OrderStatus,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const ICONS: Record<OrderStatus, LucideIcon> = {
  new: ClipboardList,
  confirmed: BadgeCheck,
  shipped: Truck,
  delivered: PackageCheck,
};

export function OrderTimeline({
  status,
  className,
}: {
  status: OrderStatus;
  className?: string;
}) {
  const currentIndex = ORDER_STATUS_FLOW.indexOf(status);

  return (
    <ol
      className={cn("flex w-full items-start", className)}
      aria-label="مراحل الطلب"
    >
      {ORDER_STATUS_FLOW.map((step, index) => {
        const Icon = ICONS[step];
        const reached = index <= currentIndex;
        const isCurrent = index === currentIndex;
        return (
          <li
            key={step}
            className={cn(
              "flex items-start",
              index < ORDER_STATUS_FLOW.length - 1 && "flex-1",
            )}
            aria-current={isCurrent ? "step" : undefined}
          >
            <div className="flex w-16 shrink-0 flex-col items-center gap-2 sm:w-20">
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full transition-colors sm:h-10 sm:w-10",
                  reached
                    ? "bg-ink text-canvas"
                    : "border border-hairline bg-canvas text-stone",
                )}
              >
                <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} />
              </span>
              <span
                className={cn(
                  "text-center text-[11px] font-medium leading-tight sm:text-xs",
                  reached ? "text-ink" : "text-stone",
                )}
              >
                {ORDER_STATUS_LABELS[step]}
              </span>
            </div>
            {index < ORDER_STATUS_FLOW.length - 1 && (
              <span
                className={cn(
                  "mt-[18px] h-px flex-1 sm:mt-5",
                  index < currentIndex ? "bg-ink" : "bg-hairline-soft",
                )}
                aria-hidden
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
