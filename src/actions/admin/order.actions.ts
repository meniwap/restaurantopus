"use server";

import { revalidatePath } from "next/cache";
import { orderRepository } from "@/data/repositories/order.repository";
import { orderService } from "@/data/services/order.service";
import { updateOrderStatusSchema } from "@/schemas/order.schema";
import { verifySession } from "@/lib/auth";
import type { ActionResult, OrderStatus } from "@/types";

async function requireAuth() {
  const valid = await verifySession();
  if (!valid) throw new Error("לא מורשה");
}

export async function getOrders(status?: OrderStatus) {
  await requireAuth();
  return orderRepository.findAll(status ? { status } : undefined);
}

export async function updateOrderStatus(input: unknown): Promise<ActionResult> {
  try {
    await requireAuth();
    const parsed = updateOrderStatusSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: "נתונים לא תקינים" };
    }

    await orderService.updateStatus(parsed.data.id, parsed.data.status);
    revalidatePath("/admin/dashboard");
    return { success: true, data: undefined };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "שגיאה בעדכון סטטוס",
    };
  }
}
