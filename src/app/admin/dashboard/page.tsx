import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { orderRepository } from "@/data/repositories/order.repository";
import { OrdersTable } from "@/components/admin/orders-table";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const isAuthenticated = await verifySession();
  if (!isAuthenticated) redirect("/admin/login");

  const orders = await orderRepository.findAll();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">הזמנות</h1>
        <p className="text-sm text-stone-500">ניהול וצפייה בהזמנות</p>
      </div>
      <OrdersTable initialOrders={orders} />
    </div>
  );
}
