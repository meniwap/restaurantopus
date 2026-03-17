"use server";

import { placeOrderSchema } from "@/schemas/order.schema";
import { orderService } from "@/data/services/order.service";
import type { ActionResult } from "@/types";

export async function placeOrder(
  input: unknown
): Promise<ActionResult<{ orderId: string; orderNumber: string }>> {
  try {
    const parsed = placeOrderSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "נתונים לא תקינים",
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
    }

    const order = await orderService.placeOrder(parsed.data);
    return {
      success: true,
      data: { orderId: order.id, orderNumber: order.orderNumber },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "שגיאה בביצוע ההזמנה",
    };
  }
}
