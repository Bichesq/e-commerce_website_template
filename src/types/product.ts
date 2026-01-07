import type { Product, ProductImage, ProductVariant, Category, ProductType, ProductTypeAttribute, Inventory } from "@prisma/client";

/**
 * Product with all relations
 */
export interface ProductWithRelations extends Product {
  productType: ProductType;
  category: Category;
  images: ProductImage[];
  variants: ProductVariant[];
  inventory: Inventory | null;
}

/**
 * Product for listing (minimal data)
 */
export interface ProductListItem {
  id: string;
  name: string;
  slug: string;
  shortDescription: string | null;
  basePrice: number;
  salePrice: number | null;
  currency: string;
  status: string;
  isFeatured: boolean;
  avgRating: number | null;
  reviewCount: number;
  primaryImage: string | null;
  categoryName: string;
  vendorName?: string;
}

/**
 * Product filters
 */
export interface ProductFilters {
  search?: string;
  categoryId?: string;
  productTypeId?: string;
  vendorId?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  isFeatured?: boolean;
  inStock?: boolean;
  attributes?: Record<string, string | number | boolean | string[]>;
  sortBy?: "price_asc" | "price_desc" | "newest" | "popular" | "rating";
  page?: number;
  limit?: number;
}

/**
 * Category with hierarchy
 */
export interface CategoryWithChildren extends Category {
  children: CategoryWithChildren[];
  parent: Category | null;
  productCount?: number;
}

/**
 * Product type with attributes
 */
export interface ProductTypeWithAttributes extends ProductType {
  attributes: ProductTypeAttribute[];
}

/**
 * Dynamic attribute value
 */
export interface AttributeValue {
  attributeId: string;
  attributeSlug: string;
  value: string | number | boolean | string[];
}

/**
 * Product for cart
 */
export interface CartProduct {
  id: string;
  name: string;
  slug: string;
  basePrice: number;
  salePrice: number | null;
  primaryImage: string | null;
  stock: number;
}
