import { db } from "@/lib/db";
import type { CreateDishInput } from "@/schemas/dish.schema";

export const dishRepository = {
  findById: (id: string) =>
    db.dish.findUnique({ where: { id }, include: { category: true } }),

  findAllAdmin: () =>
    db.dish.findMany({
      orderBy: { name: "asc" },
      include: { category: true },
    }),

  create: (data: CreateDishInput) =>
    db.dish.create({ data }),

  update: (id: string, data: Partial<CreateDishInput>) =>
    db.dish.update({ where: { id }, data }),

  delete: (id: string) =>
    db.dish.delete({ where: { id } }),

  toggleAvailability: async (id: string) => {
    const dish = await db.dish.findUnique({ where: { id } });
    if (!dish) throw new Error("מנה לא נמצאה");
    return db.dish.update({
      where: { id },
      data: { available: !dish.available },
    });
  },
};
