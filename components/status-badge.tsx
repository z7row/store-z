import { cn } from "@/lib/utils";
import {
  ORDER_STATUS_LABELS,
  type OrderStatus,
} from "@/lib/types";

const STYLES: Record<OrderStatus, { dot: string; text: string }> = {
  new: { dot: "bg-info", text: "text-ink" },
  confirmed: { dot: "bg-ink", text: "text-ink" },
  shipped: { dot: "bg-accent-teal", text: "text-ink" },
  delivered: { dot: "bg-success", text: "text-success" },
};

export function StatusBadge({
  status,
  className,
}: {
  status: OrderStatus;
  className?: string;
}) {
  const style = STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-cloud px-3 py-1 text-xs font-medium",
        style.text,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} aria-hidden />
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
