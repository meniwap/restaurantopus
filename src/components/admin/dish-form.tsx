"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createDish, updateDish } from "@/actions/admin/dish.actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { Dish, Category } from "@prisma/client";

interface DishFormProps {
  dish?: Dish;
  categories: Category[];
}

export function DishForm({ dish, categories }: DishFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const isEdit = !!dish;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const input = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      price: Number(formData.get("price")),
      imageUrl: (formData.get("imageUrl") as string) || "",
      categoryId: formData.get("categoryId") as string,
      available: formData.get("available") === "on",
      ...(isEdit && { id: dish.id }),
    };

    const result = isEdit ? await updateDish(input) : await createDish(input);

    setLoading(false);

    if (result.success) {
      router.push("/admin/dishes");
      router.refresh();
    } else {
      setError(result.error);
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">
          {error}
        </div>
      )}

      <Input
        id="name"
        name="name"
        label="שם המנה"
        defaultValue={dish?.name}
        required
        error={fieldErrors.name?.[0]}
      />

      <Textarea
        id="description"
        name="description"
        label="תיאור"
        rows={3}
        defaultValue={dish?.description}
        required
        error={fieldErrors.description?.[0]}
      />

      <Input
        id="price"
        name="price"
        label="מחיר (₪)"
        type="number"
        step="0.01"
        min="0"
        defaultValue={dish?.price}
        required
        dir="ltr"
        error={fieldErrors.price?.[0]}
      />

      <Input
        id="imageUrl"
        name="imageUrl"
        label="כתובת תמונה (URL)"
        type="url"
        defaultValue={dish?.imageUrl}
        placeholder="https://..."
        dir="ltr"
        error={fieldErrors.imageUrl?.[0]}
      />

      <div className="space-y-1">
        <label htmlFor="categoryId" className="block text-sm font-medium text-stone-700">
          קטגוריה
        </label>
        <select
          id="categoryId"
          name="categoryId"
          defaultValue={dish?.categoryId}
          required
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
        >
          <option value="">בחר קטגוריה</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {fieldErrors.categoryId && (
          <p className="text-xs text-red-600">{fieldErrors.categoryId[0]}</p>
        )}
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          name="available"
          defaultChecked={dish?.available ?? true}
          className="h-4 w-4 rounded border-stone-300 text-orange-500 focus:ring-orange-500"
        />
        <span className="text-sm text-stone-700">זמין להזמנה</span>
      </label>

      <div className="flex gap-3 pt-2">
        <Button type="submit" loading={loading}>
          {isEdit ? "עדכן מנה" : "צור מנה"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push("/admin/dishes")}
        >
          ביטול
        </Button>
      </div>
    </form>
  );
}
