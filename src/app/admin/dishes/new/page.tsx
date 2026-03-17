import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { dishRepository } from "@/data/repositories/dish.repository";
import { categoryRepository } from "@/data/repositories/category.repository";
import { DishForm } from "@/components/admin/dish-form";

export const dynamic = "force-dynamic";

export default async function NewDishPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const isAuthenticated = await verifySession();
  if (!isAuthenticated) redirect("/admin/login");

  const { edit } = await searchParams;
  const categories = await categoryRepository.findAllAdmin();

  let dish = null;
  if (edit) {
    dish = await dishRepository.findById(edit);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">
          {dish ? "עריכת מנה" : "מנה חדשה"}
        </h1>
      </div>
      <div className="bg-white rounded-xl border border-stone-200 p-6">
        <DishForm dish={dish || undefined} categories={categories} />
      </div>
    </div>
  );
}
