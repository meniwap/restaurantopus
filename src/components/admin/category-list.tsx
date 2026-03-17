"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/actions/admin/category.actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface CategoryItem {
  id: string;
  name: string;
  displayOrder: number;
  _count: { dishes: number };
}

export function CategoryList({ categories }: { categories: CategoryItem[] }) {
  const router = useRouter();
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    setLoading(true);
    await createCategory({
      name: newName.trim(),
      displayOrder: categories.length,
    });
    setNewName("");
    setLoading(false);
    router.refresh();
  }

  async function handleUpdate(id: string) {
    if (!editName.trim()) return;
    setLoading(true);
    await updateCategory({ id, name: editName.trim() });
    setEditingId(null);
    setLoading(false);
    router.refresh();
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`למחוק את "${name}"? כל המנות בקטגוריה ימחקו גם.`)) return;
    setLoading(true);
    await deleteCategory(id);
    setLoading(false);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      {/* Add new category */}
      <form onSubmit={handleCreate} className="flex gap-2">
        <Input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="שם קטגוריה חדשה"
          className="flex-1"
        />
        <Button type="submit" loading={loading} disabled={!newName.trim()}>
          הוסף
        </Button>
      </form>

      {/* Category list */}
      <div className="space-y-2">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-xl border border-stone-200 p-4 flex items-center justify-between gap-4"
          >
            {editingId === cat.id ? (
              <div className="flex items-center gap-2 flex-1">
                <Input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleUpdate(cat.id);
                    if (e.key === "Escape") setEditingId(null);
                  }}
                />
                <Button size="sm" onClick={() => handleUpdate(cat.id)} loading={loading}>
                  שמור
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setEditingId(null)}
                >
                  ביטול
                </Button>
              </div>
            ) : (
              <>
                <div>
                  <span className="font-medium text-stone-900">{cat.name}</span>
                  <span className="text-sm text-stone-500 mr-2">
                    ({cat._count.dishes} מנות)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setEditingId(cat.id);
                      setEditName(cat.name);
                    }}
                  >
                    ערוך
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(cat.id, cat.name)}
                  >
                    מחק
                  </Button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
