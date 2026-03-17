import { z } from "zod";
import { ORDER_STATUSES } from "@/types";

const cartItemSchema = z.object({
  dishId: z.string().min(1),
  quantity: z.number().int().positive().max(99),
});

export const placeOrderSchema = z.object({
  customerName: z.string().min(1, "שם נדרש").max(100),
  customerPhone: z
    .string()
    .min(7, "מספר טלפון קצר מדי")
    .max(20)
    .regex(/^[\d\s\-\+\(\)]+$/, "מספר טלפון לא תקין"),
  notes: z.string().max(500).default(""),
  items: z.array(cartItemSchema).min(1, "העגלה ריקה"),
});

export const updateOrderStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(ORDER_STATUSES),
});

export type PlaceOrderInput = z.infer<typeof placeOrderSchema>;
