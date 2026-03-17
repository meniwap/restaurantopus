"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { usePolling } from "@/hooks/use-polling";
import { OrderStatusTracker } from "@/components/order/order-status-tracker";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import type { OrderStatus } from "@/types";

type OrderData = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  customerName: string;
  items: { dishName: string; quantity: number; price: number }[];
  totalAmount: number;
  createdAt: string;
};

export default function OrderStatusPage() {
  const params = useParams();
  const orderId = params.id as string;

  const { data: order, isLoading, error } = usePolling<OrderData>(
    `/api/orders/${orderId}`,
    {
      interval: 5000,
      enabled: true,
    }
  );

  const isCompleted = order?.status === "completed";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Simple header */}
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center">
          <Link href="/menu" className="flex items-center gap-2">
            <span className="text-2xl">🍽️</span>
            <span className="font-bold text-lg text-stone-900">La Cucina</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto px-4 py-8 w-full">
        {isLoading && !order ? (
          <div className="space-y-6">
            <Skeleton className="h-8 w-48 mx-auto" />
            <Skeleton className="h-12 w-full max-w-md mx-auto" />
            <Skeleton className="h-40 w-full" />
          </div>
        ) : error ? (
          <div className="text-center space-y-4">
            <p className="text-red-600">{error}</p>
            <Link href="/menu">
              <Button>חזרה לתפריט</Button>
            </Link>
          </div>
        ) : order ? (
          <div className="space-y-8">
            {/* Order number */}
            <div className="text-center space-y-2">
              <p className="text-sm text-stone-500">מספר הזמנה</p>
              <h1 className="text-3xl font-bold font-mono text-stone-900">
                {order.orderNumber}
              </h1>
              <p className="text-stone-500">תודה {order.customerName}!</p>
            </div>

            {/* Status tracker */}
            <div className="bg-white rounded-xl border border-stone-200 p-6">
              <OrderStatusTracker currentStatus={order.status} />
              {!isCompleted && (
                <p className="text-center text-xs text-stone-400 mt-4">
                  מתעדכן אוטומטית כל 5 שניות
                </p>
              )}
            </div>

            {/* Order details */}
            <div className="bg-white rounded-xl border border-stone-200 p-5 space-y-3">
              <h2 className="font-semibold text-stone-900">פרטי ההזמנה</h2>
              <div className="divide-y divide-stone-100">
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-2 text-sm"
                  >
                    <span className="text-stone-700">
                      {item.quantity}x {item.dishName}
                    </span>
                    <span className="text-stone-900 font-medium">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-stone-200">
                <span className="font-semibold text-stone-900">סה&quot;כ</span>
                <span className="text-lg font-bold text-orange-600">
                  {formatCurrency(order.totalAmount)}
                </span>
              </div>
            </div>

            {/* Back to menu */}
            <div className="text-center">
              <Link href="/menu">
                <Button variant="secondary">חזרה לתפריט</Button>
              </Link>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
