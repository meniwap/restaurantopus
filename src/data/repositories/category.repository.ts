import { db } from "@/lib/db";

export const categoryRepository = {
  findAll: () =>
    db.category.findMany({
      orderBy: { displayOrder: "asc" },
      include: { dishes: { where: { available: true }, orderBy: { name: "asc" } } },
    }),

  findAllAdmin: () =>
    db.category.findMany({
      orderBy: { displayOrder: "asc" },
      include: { _count: { select: { dishes: true } } },
    }),

  findById: (id: string) =>
    db.category.findUnique({ where: { id } }),

  create: (data: { name: string; displayOrder: number }) =>
    db.category.create({ data }),

  update: (id: string, data: { name?: string; displayOrder?: number }) =>
    db.category.update({ where: { id }, data }),

  delete: (id: string) =>
    db.category.delete({ where: { id } }),
};
