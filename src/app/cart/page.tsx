"use client";

import Link from "next/link";
import { Header } from "@/components/layout/header";
import { CartItemRow } from "@/components/cart/cart-item";
import { CheckoutForm } from "@/components/cart/checkout-form";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const { items, totalAmount, totalItems } = useCart();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-stone-900 mb-6">העגלה שלך</h1>

        {items.length === 0 ? (
          <EmptyState
            title="העגלה ריקה"
            description="הוסיפו מנות מהתפריט כדי להתחיל הזמנה"
            action={
              <Link href="/menu">
                <Button>חזרה לתפריט</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Cart items */}
            <div className="lg:col-span-3 space-y-3">
              {items.map((item) => (
                <CartItemRow key={item.dishId} item={item} />
              ))}

              {/* Summary */}
              <div className="bg-white rounded-xl border border-stone-200 p-4 flex items-center justify-between">
                <span className="text-stone-600">
                  {totalItems} פריטים
                </span>
                <span className="text-lg font-bold text-stone-900">
                  סה&quot;כ: {formatCurrency(totalAmount)}
                </span>
              </div>
            </div>

            {/* Checkout form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-stone-200 p-5 sticky top-24">
                <CheckoutForm />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
