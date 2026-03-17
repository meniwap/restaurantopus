import { NextResponse } from "next/server";
import { orderRepository } from "@/data/repositories/order.repository";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const order = await orderRepository.findById(id);
    if (!order) {
      return NextResponse.json({ error: "הזמנה לא נמצאה" }, { status: 404 });
    }

    return NextResponse.json({
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      customerName: order.customerName,
      items: order.items.map((item) => ({
        dishName: item.dishName,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount: order.totalAmount,
      createdAt: order.createdAt.toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "שגיאת שרת" }, { status: 500 });
  }
}
