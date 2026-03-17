import { dishRepository } from "@/data/repositories/dish.repository";
import { orderRepository } from "@/data/repositories/order.repository";
import type { PlaceOrderInput } from "@/schemas/order.schema";
import { generateOrderNumber } from "@/lib/utils";
import { STATUS_TRANSITIONS, type OrderStatus } from "@/types";

export const orderService = {
  async placeOrder(input: PlaceOrderInput) {
    const dishes = await Promise.all(
      input.items.map((item) => dishRepository.findById(item.dishId))
    );

    for (let i = 0; i < dishes.length; i++) {
      const dish = dishes[i];
      if (!dish) throw new Error("מנה לא נמצאה");
      if (!dish.available) throw new Error(`${dish.name} אינה זמינה כרגע`);
    }

    const totalAmount = input.items.reduce((sum, item, i) => {
      return sum + dishes[i]!.price * item.quantity;
    }, 0);

    const orderNumber = generateOrderNumber();

    return orderRepository.create({
      orderNumber,
      customerName: input.customerName,
      customerPhone: input.customerPhone,
      notes: input.notes,
      totalAmount,
      status: "new",
      items: {
        create: input.items.map((item, i) => ({
          dishId: item.dishId,
          dishName: dishes[i]!.name,
          price: dishes[i]!.price,
          quantity: item.quantity,
        })),
      },
    });
  },

  async updateStatus(id: string, newStatus: OrderStatus) {
    const order = await orderRepository.findById(id);
    if (!order) throw new Error("הזמנה לא נמצאה");

    const expectedNext = STATUS_TRANSITIONS[order.status];
    if (expectedNext !== newStatus) {
      throw new Error(`לא ניתן לעבור מ-${order.status} ל-${newStatus}`);
    }

    return orderRepository.updateStatus(id, newStatus);
  },
};
