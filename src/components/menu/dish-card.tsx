"use client";

import Image from "next/image";
import { useCart } from "@/context/cart-context";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DishCardProps {
  dish: {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
  };
}

export function DishCard({ dish }: DishCardProps) {
  const { addItem, items } = useCart();
  const inCart = items.find((i) => i.dishId === dish.id);

  return (
    <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-[16/10] bg-stone-100">
        {dish.imageUrl ? (
          <Image
            src={dish.imageUrl}
            alt={dish.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-4xl text-stone-300">
            🍽️
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-stone-900 leading-tight">{dish.name}</h3>
          <span className="shrink-0 font-bold text-orange-600">
            {formatCurrency(dish.price)}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-stone-500 line-clamp-2 leading-relaxed">
          {dish.description}
        </p>
        <div className="mt-3">
          <Button
            size="sm"
            className="w-full"
            onClick={() =>
              addItem({
                dishId: dish.id,
                name: dish.name,
                price: dish.price,
                imageUrl: dish.imageUrl,
              })
            }
          >
            {inCart ? `בעגלה (${inCart.quantity})  +` : "הוסף לעגלה"}
          </Button>
        </div>
      </div>
    </div>
  );
}
