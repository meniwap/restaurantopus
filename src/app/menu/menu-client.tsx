"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { CategoryTabs } from "@/components/menu/category-tabs";
import { DishCard } from "@/components/menu/dish-card";
import { EmptyState } from "@/components/ui/empty-state";
import type { Category, Dish } from "@prisma/client";

type CategoryWithDishes = Category & { dishes: Dish[] };

export function MenuClient({
  categories,
}: {
  categories: CategoryWithDishes[];
}) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredCategories = activeCategory
    ? categories.filter((c) => c.id === activeCategory)
    : categories;

  const allDishes = filteredCategories.flatMap((c) => c.dishes);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Hero */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-stone-900">La Cucina</h1>
          <p className="text-stone-500">מטבח איטלקי אותנטי · הזמינו אונליין</p>
        </div>

        {/* Category tabs */}
        <CategoryTabs
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
          activeId={activeCategory}
          onSelect={setActiveCategory}
        />

        {/* Dishes grid */}
        {allDishes.length === 0 ? (
          <EmptyState
            title="אין מנות זמינות"
            description="נסו לבחור קטגוריה אחרת"
          />
        ) : (
          <>
            {filteredCategories.map((category) =>
              category.dishes.length > 0 ? (
                <section key={category.id}>
                  {!activeCategory && (
                    <h2 className="text-xl font-bold text-stone-800 mb-3">
                      {category.name}
                    </h2>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.dishes.map((dish) => (
                      <DishCard key={dish.id} dish={dish} />
                    ))}
                  </div>
                </section>
              ) : null
            )}
          </>
        )}
      </main>
    </div>
  );
}
