"use client";

import { cn } from "@/lib/utils";
import { ORDER_STATUSES, STATUS_LABELS, type OrderStatus } from "@/types";

const statusIcons: Record<OrderStatus, string> = {
  new: "📝",
  preparing: "👨‍🍳",
  ready: "✅",
  completed: "🎉",
};

export function OrderStatusTracker({ currentStatus }: { currentStatus: OrderStatus }) {
  const currentIndex = ORDER_STATUSES.indexOf(currentStatus);

  return (
    <div className="flex items-center justify-between w-full max-w-md mx-auto">
      {ORDER_STATUSES.map((status, index) => {
        const isActive = index <= currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div key={status} className="flex flex-col items-center relative flex-1">
            {/* Connector line */}
            {index > 0 && (
              <div
                className={cn(
                  "absolute top-5 left-1/2 w-full h-0.5 -translate-y-1/2",
                  index <= currentIndex ? "bg-orange-500" : "bg-stone-200"
                )}
                style={{ right: "50%", left: "-50%" }}
              />
            )}

            {/* Circle */}
            <div
              className={cn(
                "relative z-10 flex items-center justify-center h-10 w-10 rounded-full text-lg transition-all duration-300",
                isCurrent
                  ? "bg-orange-500 text-white shadow-lg scale-110"
                  : isActive
                  ? "bg-orange-100 text-orange-600"
                  : "bg-stone-100 text-stone-400"
              )}
            >
              {statusIcons[status]}
            </div>

            {/* Label */}
            <span
              className={cn(
                "mt-2 text-xs font-medium transition-colors",
                isCurrent
                  ? "text-orange-600"
                  : isActive
                  ? "text-stone-700"
                  : "text-stone-400"
              )}
            >
              {STATUS_LABELS[status]}
            </span>
          </div>
        );
      })}
    </div>
  );
}
