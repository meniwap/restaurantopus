"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/cart-context";
import { placeOrder } from "@/actions/order.actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function CheckoutForm() {
  const { items, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const result = await placeOrder({
      customerName: formData.get("customerName") as string,
      customerPhone: formData.get("customerPhone") as string,
      notes: formData.get("notes") as string || "",
      items: items.map((i) => ({ dishId: i.dishId, quantity: i.quantity })),
    });

    setLoading(false);

    if (result.success) {
      clearCart();
      router.push(`/order/${result.data.orderId}`);
    } else {
      setError(result.error);
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-lg font-semibold text-stone-900">פרטי ההזמנה</h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">
          {error}
        </div>
      )}

      <Input
        id="customerName"
        name="customerName"
        label="שם"
        placeholder="השם שלך"
        required
        error={fieldErrors.customerName?.[0]}
      />

      <Input
        id="customerPhone"
        name="customerPhone"
        label="טלפון"
        placeholder="050-1234567"
        type="tel"
        dir="ltr"
        required
        error={fieldErrors.customerPhone?.[0]}
      />

      <Textarea
        id="notes"
        name="notes"
        label="הערות (אופציונלי)"
        placeholder="בקשות מיוחדות, אלרגיות..."
        rows={3}
        error={fieldErrors.notes?.[0]}
      />

      <Button type="submit" size="lg" className="w-full" loading={loading}>
        שלח הזמנה
      </Button>
    </form>
  );
}
