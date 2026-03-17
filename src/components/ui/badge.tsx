import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/types";
import { STATUS_LABELS } from "@/types";

const statusStyles: Record<OrderStatus, string> = {
  new: "bg-blue-100 text-blue-700",
  preparing: "bg-amber-100 text-amber-700",
  ready: "bg-green-100 text-green-700",
  completed: "bg-stone-100 text-stone-500",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        statusStyles[status]
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
