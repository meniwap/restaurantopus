"use server";

import { revalidatePath } from "next/cache";
import { createDishSchema, updateDishSchema } from "@/schemas/dish.schema";
import { dishRepository } from "@/data/repositories/dish.repository";
import { verifySession } from "@/lib/auth";
import type { ActionResult } from "@/types";

async function requireAuth() {
  const valid = await verifySession();
  if (!valid) throw new Error("לא מורשה");
}

export async function createDish(input: unknown): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAuth();
    const parsed = createDishSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "נתונים לא תקינים",
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
    }

    const dish = await dishRepository.create(parsed.data);
    revalidatePath("/menu");
    revalidatePath("/admin/dishes");
    return { success: true, data: { id: dish.id } };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "שגיאה ביצירת מנה",
    };
  }
}

export async function updateDish(input: unknown): Promise<ActionResult> {
  try {
    await requireAuth();
    const parsed = updateDishSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "נתונים לא תקינים",
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
    }

    const { id, ...data } = parsed.data;
    await dishRepository.update(id, data);
    revalidatePath("/menu");
    revalidatePath("/admin/dishes");
    return { success: true, data: undefined };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "שגיאה בעדכון מנה",
    };
  }
}

export async function deleteDish(id: string): Promise<ActionResult> {
  try {
    await requireAuth();
    await dishRepository.delete(id);
    revalidatePath("/menu");
    revalidatePath("/admin/dishes");
    return { success: true, data: undefined };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "שגיאה במחיקת מנה",
    };
  }
}

export async function toggleDishAvailability(id: string): Promise<ActionResult> {
  try {
    await requireAuth();
    await dishRepository.toggleAvailability(id);
    revalidatePath("/menu");
    revalidatePath("/admin/dishes");
    return { success: true, data: undefined };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "שגיאה בעדכון זמינות",
    };
  }
}
