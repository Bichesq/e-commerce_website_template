import type { Vendor, VendorPayout } from "@prisma/client";

/**
 * Vendor with stats
 */
export interface VendorWithStats extends Vendor {
  productCount: number;
  orderCount: number;
  pendingPayouts: number;
}

/**
 * Vendor for listing
 */
export interface VendorListItem {
  id: string;
  businessName: string;
  slug: string;
  logo: string | null;
  status: string;
  isVerified: boolean;
  rating: number | null;
  totalSales: number;
  productCount: number;
  createdAt: Date;
}

/**
 * Vendor filters
 */
export interface VendorFilters {
  search?: string;
  status?: string;
  isVerified?: boolean;
  sortBy?: "name_asc" | "name_desc" | "sales_desc" | "rating_desc" | "date_desc";
  page?: number;
  limit?: number;
}

/**
 * Vendor dashboard stats
 */
export interface VendorDashboardStats {
  totalProducts: number;
  activeProducts: number;
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  pendingPayouts: number;
  rating: number | null;
  reviewCount: number;
}

/**
 * Payout with period info
 */
export interface PayoutWithDetails extends VendorPayout {
  orderCount: number;
  grossAmount: number;
  commissionAmount: number;
}
