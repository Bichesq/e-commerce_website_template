/**
 * Payment gateway configuration.
 */

export const paymentConfig = {
  // ==========================================
  // RAZORPAY CONFIGURATION
  // ==========================================
  razorpay: {
    enabled: true,
    keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
    keySecret: process.env.RAZORPAY_KEY_SECRET || "",
    webhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || "",
    
    // Checkout options
    options: {
      name: "Your Store Name",
      description: "Premium Jewelry Store",
      image: "/images/logo.svg",
      theme: {
        color: "#D4AF37",
      },
      // Prefill user details
      prefill: {
        name: true,
        email: true,
        contact: true,
      },
      // Payment methods to show
      config: {
        display: {
          blocks: {
            banks: {
              name: "Pay using UPI/Cards/Netbanking",
              instruments: [
                { method: "upi" },
                { method: "card" },
                { method: "netbanking" },
                { method: "wallet" },
              ],
            },
          },
          sequence: ["block.banks"],
          preferences: {
            show_default_blocks: false,
          },
        },
      },
    },
  },

  // ==========================================
  // STRIPE CONFIGURATION (Future)
  // ==========================================
  stripe: {
    enabled: false,
    publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "",
    secretKey: process.env.STRIPE_SECRET_KEY || "",
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || "",
  },

  // ==========================================
  // PAYPAL CONFIGURATION (Future)
  // ==========================================
  paypal: {
    enabled: false,
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "",
    clientSecret: process.env.PAYPAL_CLIENT_SECRET || "",
    mode: (process.env.PAYPAL_MODE as "sandbox" | "live") || "sandbox",
  },

  // ==========================================
  // CASH ON DELIVERY
  // ==========================================
  cod: {
    enabled: true,
    /** Additional charge for COD orders */
    additionalCharge: 0,
    /** Maximum order value for COD */
    maxOrderValue: 100000,
    /** Minimum order value for COD */
    minOrderValue: 500,
  },

  // ==========================================
  // BANK TRANSFER
  // ==========================================
  bankTransfer: {
    enabled: false,
    bankName: "HDFC Bank",
    accountName: "Your Company Ltd",
    accountNumber: "50100123456789",
    ifscCode: "HDFC0001234",
    branchName: "Mumbai Main Branch",
    /** Instructions to show to customer */
    instructions:
      "Please transfer the exact amount and use your Order ID as the payment reference.",
  },

  // ==========================================
  // GENERAL SETTINGS
  // ==========================================
  general: {
    /** Default currency for payments */
    defaultCurrency: "INR",
    
    /** Supported currencies for payment */
    supportedCurrencies: ["INR", "USD"],
    
    /** Order prefix for payment references */
    orderPrefix: "ORD",
    
    /** Retry attempts for failed payments */
    maxRetryAttempts: 3,
    
    /** Time window for payment retry (in minutes) */
    retryWindowMinutes: 30,
  },
} as const;

export type PaymentConfig = typeof paymentConfig;
