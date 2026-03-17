export const ORDER_STATUSES = ["new", "preparing", "ready", "completed"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type CartItem = {
  dishId: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> };

export const STATUS_LABELS: Record<OrderStatus, string> = {
  new: "חדשה",
  preparing: "בהכנה",
  ready: "מוכנה",
  completed: "הושלמה",
};

export const STATUS_TRANSITIONS: Record<string, OrderStatus | undefined> = {
  new: "preparing",
  preparing: "ready",
  ready: "completed",
};
