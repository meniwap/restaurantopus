import { redirect } from "next/navigation";
import Link from "next/link";
import { verifySession } from "@/lib/auth";
import { dishRepository } from "@/data/repositories/dish.repository";
import { DishTable } from "@/components/admin/dish-table";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export const dynamic = "force-dynamic";

export default async function AdminDishesPage() {
  const isAuthenticated = await verifySession();
  if (!isAuthenticated) redirect("/admin/login");

  const dishes = await dishRepository.findAllAdmin();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">מנות</h1>
          <p className="text-sm text-stone-500">{dishes.length} מנות</p>
        </div>
        <Link href="/admin/dishes/new">
          <Button>+ מנה חדשה</Button>
        </Link>
      </div>

      {dishes.length === 0 ? (
        <EmptyState
          title="אין מנות עדיין"
          description="צרו מנה חדשה כדי להתחיל"
          action={
            <Link href="/admin/dishes/new">
              <Button>צור מנה</Button>
            </Link>
          }
        />
      ) : (
        <DishTable dishes={dishes} />
      )}
    </div>
  );
}
