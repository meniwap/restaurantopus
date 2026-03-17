"use server";

import { revalidatePath } from "next/cache";
import { createCategorySchema, updateCategorySchema } from "@/schemas/category.schema";
import { categoryRepository } from "@/data/repositories/category.repository";
import { verifySession } from "@/lib/auth";
import type { ActionResult } from "@/types";

async function requireAuth() {
  const valid = await verifySession();
  if (!valid) throw new Error("לא מורשה");
}

export async function createCategory(input: unknown): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAuth();
    const parsed = createCategorySchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "נתונים לא תקינים",
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
    }

    const category = await categoryRepository.create(parsed.data);
    revalidatePath("/menu");
    revalidatePath("/admin/categories");
    return { success: true, data: { id: category.id } };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "שגיאה ביצירת קטגוריה",
    };
  }
}

export async function updateCategory(input: unknown): Promise<ActionResult> {
  try {
    await requireAuth();
    const parsed = updateCategorySchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "נתונים לא תקינים",
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
    }

    const { id, ...data } = parsed.data;
    await categoryRepository.update(id, data);
    revalidatePath("/menu");
    revalidatePath("/admin/categories");
    return { success: true, data: undefined };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "שגיאה בעדכון קטגוריה",
    };
  }
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  try {
    await requireAuth();
    await categoryRepository.delete(id);
    revalidatePath("/menu");
    revalidatePath("/admin/categories");
    return { success: true, data: undefined };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "שגיאה במחיקת קטגוריה",
    };
  }
}
