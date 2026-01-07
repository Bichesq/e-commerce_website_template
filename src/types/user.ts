import type { User, Address } from "@prisma/client";

/**
 * User with addresses
 */
export interface UserWithAddresses extends User {
  addresses: Address[];
}

/**
 * User for listing (admin)
 */
export interface UserListItem {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  role: string;
  isActive: boolean;
  createdAt: Date;
  orderCount: number;
  totalSpent: number;
}

/**
 * User filters
 */
export interface UserFilters {
  search?: string;
  role?: string;
  isActive?: boolean;
  sortBy?: "name_asc" | "name_desc" | "date_asc" | "date_desc" | "orders_desc";
  page?: number;
  limit?: number;
}

/**
 * Session user (from Auth.js)
 */
export interface SessionUser {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: "CUSTOMER" | "VENDOR" | "ADMIN" | "SUPER_ADMIN";
}

/**
 * User profile update data
 */
export interface ProfileUpdateData {
  name?: string;
  phone?: string;
  avatar?: string;
}
