"use client";

import { useState, useEffect, useCallback } from "react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { updateOrderStatus } from "@/actions/admin/order.actions";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ORDER_STATUSES, STATUS_LABELS, STATUS_TRANSITIONS, type OrderStatus } from "@/types";
import type { Order, OrderItem } from "@prisma/client";

type OrderWithItems = Order & { items: OrderItem[] };

export function OrdersTable({ initialOrders }: { initialOrders: OrderWithItems[] }) {
  const [orders, setOrders] = useState(initialOrders);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    setOrders(initialOrders);
  }, [initialOrders]);

  const filteredOrders = statusFilter === "all"
    ? orders
    : orders.filter((o) => o.status === statusFilter);

  const handleAdvance = useCallback(async (orderId: string, nextStatus: OrderStatus) => {
    setLoading(orderId);
    const result = await updateOrderStatus({ id: orderId, status: nextStatus });
    if (result.success) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
      );
    }
    setLoading(null);
  }, []);

  return (
    <div className="space-y-4">
      {/* Status filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setStatusFilter("all")}
          className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            statusFilter === "all"
              ? "bg-stone-900 text-white"
              : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
          }`}
        >
          הכל ({orders.length})
        </button>
        {ORDER_STATUSES.map((s) => {
          const count = orders.filter((o) => o.status === s).length;
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                statusFilter === s
                  ? "bg-stone-900 text-white"
                  : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
              }`}
            >
              {STATUS_LABELS[s]} ({count})
            </button>
          );
        })}
      </div>

      {/* Orders list */}
      {filteredOrders.length === 0 ? (
        <EmptyState title="אין הזמנות" description="לא נמצאו הזמנות בסטטוס זה" />
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => {
            const nextStatus = STATUS_TRANSITIONS[order.status];
            return (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-stone-200 p-4 space-y-3"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-stone-900">
                      {order.orderNumber}
                    </span>
                    <StatusBadge status={order.status as OrderStatus} />
                  </div>
                  <span className="text-xs text-stone-500">
                    {formatDate(new Date(order.createdAt))}
                  </span>
                </div>

                <div className="text-sm text-stone-600">
                  <p>
                    <span className="font-medium">{order.customerName}</span>
                    {" · "}
                    <span dir="ltr">{order.customerPhone}</span>
                  </p>
                  {order.notes && (
                    <p className="text-stone-500 mt-1">💬 {order.notes}</p>
                  )}
                </div>

                <div className="text-sm text-stone-500">
                  {order.items.map((item, i) => (
                    <span key={item.id}>
                      {item.quantity}x {item.dishName}
                      {i < order.items.length - 1 ? " · " : ""}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                  <span className="font-bold text-stone-900">
                    {formatCurrency(order.totalAmount)}
                  </span>
                  {nextStatus && (
                    <Button
                      size="sm"
                      loading={loading === order.id}
                      onClick={() => handleAdvance(order.id, nextStatus)}
                    >
                      העבר ל{STATUS_LABELS[nextStatus]}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
