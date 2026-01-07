import { z } from "zod";

// ==========================================
// AUTH SCHEMAS
// ==========================================

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z.string(),
    phone: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

// ==========================================
// PRODUCT SCHEMAS
// ==========================================

export const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().optional(),
  productTypeId: z.string().min(1, "Product type is required"),
  categoryId: z.string().min(1, "Category is required"),
  description: z.string().optional(),
  shortDescription: z.string().max(200).optional(),
  basePrice: z.number().positive("Price must be positive"),
  salePrice: z.number().positive().optional().nullable(),
  costPrice: z.number().positive().optional().nullable(),
  currency: z.string().default("INR"),
  attributes: z.record(z.string(), z.unknown()).default({}),
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  status: z.enum(["DRAFT", "ACTIVE", "INACTIVE", "OUT_OF_STOCK", "ARCHIVED"]),
  isFeatured: z.boolean().default(false),
});

export const productTypeSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().optional(),
  description: z.string().optional(),
  isActive: z.boolean().default(true),
});

export const productTypeAttributeSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().optional(),
  type: z.enum([
    "STRING",
    "NUMBER",
    "SELECT",
    "MULTI_SELECT",
    "BOOLEAN",
    "DATE",
    "COLOR",
  ]),
  isRequired: z.boolean().default(false),
  isFilterable: z.boolean().default(true),
  isVisible: z.boolean().default(true),
  options: z.array(z.string()).optional(),
  unit: z.string().optional(),
  sortOrder: z.number().default(0),
});

// ==========================================
// CATEGORY SCHEMAS
// ==========================================

export const categorySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().optional(),
  description: z.string().optional(),
  image: z.string().url().optional().nullable(),
  parentId: z.string().optional().nullable(),
  sortOrder: z.number().default(0),
  isActive: z.boolean().default(true),
});

// ==========================================
// ADDRESS SCHEMAS
// ==========================================

export const addressSchema = z.object({
  label: z.string().optional(),
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  addressLine1: z.string().min(5, "Address is required"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  postalCode: z.string().min(5, "Postal code is required"),
  country: z.string().min(2, "Country is required"),
  isDefault: z.boolean().default(false),
});

// ==========================================
// ORDER SCHEMAS
// ==========================================

export const createOrderSchema = z.object({
  addressId: z.string().min(1, "Shipping address is required"),
  couponCode: z.string().optional(),
  customerNote: z.string().max(500).optional(),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum([
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
    "REFUNDED",
  ]),
  comment: z.string().optional(),
});

// ==========================================
// COUPON SCHEMAS
// ==========================================

export const couponSchema = z.object({
  code: z
    .string()
    .min(3, "Code must be at least 3 characters")
    .max(20)
    .toUpperCase(),
  description: z.string().optional(),
  type: z.enum(["PERCENTAGE", "FIXED", "FREE_SHIPPING"]),
  value: z.number().positive("Value must be positive"),
  minOrderValue: z.number().positive().optional().nullable(),
  maxDiscount: z.number().positive().optional().nullable(),
  usageLimit: z.number().int().positive().optional().nullable(),
  perUserLimit: z.number().int().positive().default(1),
  startDate: z.date().optional().nullable(),
  endDate: z.date().optional().nullable(),
  isActive: z.boolean().default(true),
  applicableCategories: z.array(z.string()).optional().nullable(),
  applicableProducts: z.array(z.string()).optional().nullable(),
});

// ==========================================
// QUERY SCHEMAS
// ==========================================

export const productQuerySchema = z.object({
  productId: z.string().min(1, "Product ID is required"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const queryReplySchema = z.object({
  adminReply: z.string().min(10, "Reply must be at least 10 characters"),
});

// ==========================================
// VENDOR SCHEMAS
// ==========================================

export const vendorRegistrationSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  description: z.string().optional(),
  contactEmail: z.string().email("Invalid email address"),
  contactPhone: z.string().min(10, "Valid phone number is required"),
  address: z.string().optional(),
});

export const vendorUpdateSchema = z.object({
  businessName: z.string().min(2).optional(),
  description: z.string().optional(),
  logo: z.string().url().optional().nullable(),
  banner: z.string().url().optional().nullable(),
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().min(10).optional(),
  address: z.string().optional(),
});

// ==========================================
// INVENTORY SCHEMAS
// ==========================================

export const inventoryUpdateSchema = z.object({
  quantity: z.number().int().min(0, "Quantity cannot be negative"),
  lowStockThreshold: z.number().int().min(0).optional(),
  reorderPoint: z.number().int().min(0).optional(),
  reorderQty: z.number().int().min(1).optional(),
  location: z.string().optional(),
});

export const inventoryMovementSchema = z.object({
  type: z.enum([
    "PURCHASE",
    "SALE",
    "RETURN",
    "ADJUSTMENT",
    "TRANSFER",
    "DAMAGE",
    "RESERVED",
    "UNRESERVED",
  ]),
  quantity: z.number().int(),
  reference: z.string().optional(),
  notes: z.string().optional(),
});

// ==========================================
// PAYMENT SCHEMAS
// ==========================================

export const createPaymentOrderSchema = z.object({
  orderId: z.string().min(1, "Order ID is required"),
  amount: z.number().positive("Amount must be positive"),
  currency: z.string().default("INR"),
});

export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
  orderId: z.string(),
});

// ==========================================
// TYPE EXPORTS
// ==========================================

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type ProductTypeInput = z.infer<typeof productTypeSchema>;
export type ProductTypeAttributeInput = z.infer<typeof productTypeAttributeSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type CouponInput = z.infer<typeof couponSchema>;
export type ProductQueryInput = z.infer<typeof productQuerySchema>;
export type VendorRegistrationInput = z.infer<typeof vendorRegistrationSchema>;
export type InventoryUpdateInput = z.infer<typeof inventoryUpdateSchema>;
export type InventoryMovementInput = z.infer<typeof inventoryMovementSchema>;
