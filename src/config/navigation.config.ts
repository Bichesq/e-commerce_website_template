import {
  Home,
  ShoppingBag,
  Layers,
  Tag,
  Package,
  Users,
  MessageSquare,
  Settings,
  BarChart3,
  Store,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  badge?: string;
  children?: NavItem[];
  requiredRole?: ("ADMIN" | "SUPER_ADMIN" | "VENDOR")[];
  featureFlag?: string;
}

/**
 * Storefront navigation configuration
 */
export const storefrontNav: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Shop",
    href: "/products",
    children: [
      { title: "All Products", href: "/products" },
      { title: "New Arrivals", href: "/products?sort=newest" },
      { title: "Best Sellers", href: "/products?sort=popular" },
      { title: "On Sale", href: "/products?sale=true" },
    ],
  },
  {
    title: "Categories",
    href: "/categories",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

/**
 * Admin sidebar navigation configuration
 */
export const adminNav: NavItem[] = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: Home,
  },
  {
    title: "Products",
    href: "/admin/products",
    icon: ShoppingBag,
    children: [
      { title: "All Products", href: "/admin/products" },
      { title: "Add Product", href: "/admin/products/new" },
      { title: "Product Types", href: "/admin/products/types" },
    ],
  },
  {
    title: "Categories",
    href: "/admin/categories",
    icon: Layers,
  },
  {
    title: "Orders",
    href: "/admin/orders",
    icon: Package,
  },
  {
    title: "Inventory",
    href: "/admin/inventory",
    icon: BarChart3,
    featureFlag: "inventoryManagement",
  },
  {
    title: "Coupons",
    href: "/admin/coupons",
    icon: Tag,
    featureFlag: "coupons",
  },
  {
    title: "Customers",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Vendors",
    href: "/admin/vendors",
    icon: Store,
    featureFlag: "multiVendor",
  },
  {
    title: "Queries",
    href: "/admin/queries",
    icon: MessageSquare,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
    children: [
      { title: "General", href: "/admin/settings" },
      { title: "Payment", href: "/admin/settings/payment" },
      { title: "Email", href: "/admin/settings/email" },
      { title: "Currency", href: "/admin/settings/currency" },
    ],
  },
];

/**
 * Vendor dashboard navigation configuration
 */
export const vendorNav: NavItem[] = [
  {
    title: "Dashboard",
    href: "/vendor",
    icon: Home,
  },
  {
    title: "Products",
    href: "/vendor/products",
    icon: ShoppingBag,
    children: [
      { title: "My Products", href: "/vendor/products" },
      { title: "Add Product", href: "/vendor/products/new" },
    ],
  },
  {
    title: "Orders",
    href: "/vendor/orders",
    icon: Package,
  },
  {
    title: "Payouts",
    href: "/vendor/payouts",
    icon: Wallet,
  },
  {
    title: "Settings",
    href: "/vendor/settings",
    icon: Settings,
  },
];

/**
 * Footer navigation configuration
 */
export const footerNav = {
  shop: [
    { title: "All Products", href: "/products" },
    { title: "New Arrivals", href: "/products?sort=newest" },
    { title: "Best Sellers", href: "/products?sort=popular" },
    { title: "Sale", href: "/products?sale=true" },
  ],
  support: [
    { title: "Contact Us", href: "/contact" },
    { title: "FAQs", href: "/faqs" },
    { title: "Shipping Info", href: "/shipping" },
    { title: "Returns", href: "/returns" },
  ],
  company: [
    { title: "About Us", href: "/about" },
    { title: "Careers", href: "/careers" },
    { title: "Blog", href: "/blog" },
    { title: "Press", href: "/press" },
  ],
  legal: [
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Terms of Service", href: "/terms" },
    { title: "Refund Policy", href: "/refund-policy" },
  ],
};

export type NavigationConfig = {
  storefrontNav: typeof storefrontNav;
  adminNav: typeof adminNav;
  vendorNav: typeof vendorNav;
  footerNav: typeof footerNav;
};
