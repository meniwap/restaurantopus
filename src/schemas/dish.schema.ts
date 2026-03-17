import { z } from "zod";

export const createDishSchema = z.object({
  name: z.string().min(1, "שם המנה נדרש").max(100),
  description: z.string().min(1, "תיאור נדרש").max(500),
  price: z.coerce.number().positive("מחיר חייב להיות חיובי"),
  imageUrl: z.string().url("כתובת URL לא תקינה").or(z.literal("")),
  categoryId: z.string().min(1, "קטגוריה נדרשת"),
  available: z.coerce.boolean().default(true),
});

export const updateDishSchema = createDishSchema.partial().extend({
  id: z.string().min(1),
});

export type CreateDishInput = z.infer<typeof createDishSchema>;
export type UpdateDishInput = z.infer<typeof updateDishSchema>;
