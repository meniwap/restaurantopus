"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteDish, toggleDishAvailability } from "@/actions/admin/dish.actions";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import type { Dish, Category } from "@prisma/client";

type DishWithCategory = Dish & { category: Category };

export function DishTable({ dishes }: { dishes: DishWithCategory[] }) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function handleToggle(id: string) {
    setLoadingId(id);
    await toggleDishAvailability(id);
    router.refresh();
    setLoadingId(null);
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`למחוק את "${name}"?`)) return;
    setLoadingId(id);
    await deleteDish(id);
    router.refresh();
    setLoadingId(null);
  }

  return (
    <div className="space-y-2">
      {dishes.map((dish) => (
        <div
          key={dish.id}
          className="bg-white rounded-xl border border-stone-200 p-4 flex items-center justify-between gap-4 flex-wrap"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium text-stone-900">{dish.name}</span>
              {!dish.available && (
                <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                  לא זמין
                </span>
              )}
            </div>
            <p className="text-sm text-stone-500">
              {dish.category.name} · {formatCurrency(dish.price)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleToggle(dish.id)}
              disabled={loadingId === dish.id}
            >
              {dish.available ? "הסתר" : "הצג"}
            </Button>
            <Link href={`/admin/dishes/new?edit=${dish.id}`}>
              <Button size="sm" variant="secondary">
                ערוך
              </Button>
            </Link>
            <Button
              size="sm"
              variant="danger"
              onClick={() => handleDelete(dish.id, dish.name)}
              disabled={loadingId === dish.id}
            >
              מחק
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
