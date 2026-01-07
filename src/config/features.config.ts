/**
 * Feature flags for modular functionality.
 * Toggle features on/off without code changes.
 */
export const featuresConfig = {
  // ==========================================
  // PLATFORM MODE
  // ==========================================
  
  /**
   * Enable multi-vendor marketplace mode.
   * When false, operates as a single-store platform.
   */
  multiVendor: false,

  // ==========================================
  // AUTHENTICATION
  // ==========================================
  
  /** Allow social login (Google, Facebook, etc.) */
  socialLogin: true,
  
  /** Enable Multi-Factor Authentication */
  mfaEnabled: false,
  
  /** Require email verification for new accounts */
  emailVerification: true,
  
  /** Allow password reset via email */
  passwordReset: true,

  // ==========================================
  // STOREFRONT FEATURES
  // ==========================================
  
  /** Enable product reviews and ratings */
  productReviews: true,
  
  /** Enable wishlist functionality */
  wishlist: true,
  
  /** Enable product comparison */
  compareProducts: false,
  
  /** Show recently viewed products */
  recentlyViewed: true,
  
  /** Enable product search with suggestions */
  searchSuggestions: true,
  
  /** Show stock quantity on product page */
  showStockQuantity: false,
  
  /** Enable product quick view modal */
  quickView: true,

  // ==========================================
  // CHECKOUT FEATURES
  // ==========================================
  
  /** Allow checkout without creating an account */
  guestCheckout: false,
  
  /** Enable multiple currency support */
  multipleCurrencies: true,
  
  /** Enable coupon/discount codes */
  coupons: true,
  
  /** Enable gift wrapping option */
  giftWrapping: false,
  
  /** Enable order notes from customer */
  orderNotes: true,

  // ==========================================
  // PAYMENT METHODS
  // ==========================================
  
  /** Razorpay payment gateway */
  razorpay: true,
  
  /** Stripe payment gateway */
  stripe: false,
  
  /** PayPal payment gateway */
  paypal: false,
  
  /** Cash on Delivery */
  cod: true,
  
  /** Bank Transfer */
  bankTransfer: false,

  // ==========================================
  // ADMIN FEATURES
  // ==========================================
  
  /** Enable inventory management */
  inventoryManagement: true,
  
  /** Enable advanced analytics dashboard */
  analyticsAdvanced: false,
  
  /** Enable bulk product import/export */
  bulkOperations: true,
  
  /** Enable activity logging */
  activityLogs: true,

  // ==========================================
  // NOTIFICATION FEATURES
  // ==========================================
  
  /** Send email notifications */
  emailNotifications: true,
  
  /** Send SMS notifications */
  smsNotifications: false,
  
  /** Enable push notifications */
  pushNotifications: false,
  
  /** Send WhatsApp notifications */
  whatsappNotifications: false,

  // ==========================================
  // VENDOR FEATURES (Multi-Vendor Mode)
  // ==========================================
  
  /** Allow vendor self-registration */
  vendorRegistration: true,
  
  /** Require admin approval for new vendors */
  vendorApprovalRequired: true,
  
  /** Allow vendors to manage their own payouts */
  vendorPayoutRequests: true,
  
  /** Show vendor information on product pages */
  showVendorInfo: true,
} as const;

export type FeaturesConfig = typeof featuresConfig;

/**
 * Check if a feature is enabled
 */
export function isFeatureEnabled(feature: keyof FeaturesConfig): boolean {
  return featuresConfig[feature];
}
