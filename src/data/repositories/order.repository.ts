import { db } from "@/lib/db";
import type { OrderStatus } from "@/types";
import type { Prisma } from "@prisma/client";

export const orderRepository = {
  findById: (id: string) =>
    db.order.findUnique({ where: { id }, include: { items: true } }),

  findByOrderNumber: (orderNumber: string) =>
    db.order.findUnique({ where: { orderNumber }, include: { items: true } }),

  findAll: (filters?: { status?: OrderStatus }) =>
    db.order.findMany({
      where: filters?.status ? { status: filters.status } : undefined,
      include: { items: true },
      orderBy: { createdAt: "desc" },
    }),

  create: (data: Prisma.OrderCreateInput) =>
    db.order.create({ data, include: { items: true } }),

  updateStatus: (id: string, status: string) =>
    db.order.update({ where: { id }, data: { status } }),
};
