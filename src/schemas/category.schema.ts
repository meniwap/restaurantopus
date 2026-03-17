import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(1, "שם הקטגוריה נדרש").max(50),
  displayOrder: z.coerce.number().int().nonnegative().default(0),
});

export const updateCategorySchema = createCategorySchema.partial().extend({
  id: z.string().min(1),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
