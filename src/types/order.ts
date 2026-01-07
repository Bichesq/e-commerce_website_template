import type { Order, OrderItem, OrderTimeline, Payment, Address } from "@prisma/client";

/**
 * Order with all relations
 */
export interface OrderWithRelations extends Order {
  items: OrderItemWithProduct[];
  address: Address;
  payments: Payment[];
  timeline: OrderTimeline[];
}

/**
 * Order item with product info
 */
export interface OrderItemWithProduct extends OrderItem {
  product: {
    id: string;
    name: string;
    slug: string;
    images: { url: string }[];
  };
}

/**
 * Order for listing
 */
export interface OrderListItem {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  total: number;
  currency: string;
  itemCount: number;
  createdAt: Date;
  customerName: string;
  customerEmail: string;
}

/**
 * Order filters
 */
export interface OrderFilters {
  search?: string;
  status?: string;
  paymentStatus?: string;
  vendorId?: string;
  userId?: string;
  startDate?: Date;
  endDate?: Date;
  minTotal?: number;
  maxTotal?: number;
  sortBy?: "date_asc" | "date_desc" | "total_asc" | "total_desc";
  page?: number;
  limit?: number;
}

/**
 * Order summary for dashboard
 */
export interface OrderSummary {
  totalOrders: number;
  pendingOrders: number;
  processingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
}

/**
 * Cart item
 */
export interface CartItemData {
  id: string;
  productId: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image: string | null;
  stock: number;
  maxQuantity: number;
}

/**
 * Cart summary
 */
export interface CartSummary {
  items: CartItemData[];
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  currency: string;
  couponCode: string | null;
  itemCount: number;
}

/**
 * Checkout data
 */
export interface CheckoutData {
  cart: CartSummary;
  addresses: Address[];
  selectedAddressId: string | null;
  paymentMethod: string | null;
}
