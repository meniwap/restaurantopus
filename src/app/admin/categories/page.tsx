import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { categoryRepository } from "@/data/repositories/category.repository";
import { CategoryList } from "@/components/admin/category-list";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const isAuthenticated = await verifySession();
  if (!isAuthenticated) redirect("/admin/login");

  const categories = await categoryRepository.findAllAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">קטגוריות</h1>
        <p className="text-sm text-stone-500">ניהול קטגוריות התפריט</p>
      </div>
      <CategoryList categories={categories} />
    </div>
  );
}
