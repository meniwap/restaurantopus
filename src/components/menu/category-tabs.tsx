"use client";

import { cn } from "@/lib/utils";

interface CategoryTabsProps {
  categories: { id: string; name: string }[];
  activeId: string | null;
  onSelect: (id: string | null) => void;
}

export function CategoryTabs({ categories, activeId, onSelect }: CategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap",
          activeId === null
            ? "bg-orange-500 text-white shadow-sm"
            : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
        )}
      >
        הכל
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={cn(
            "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap",
            activeId === cat.id
              ? "bg-orange-500 text-white shadow-sm"
              : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
