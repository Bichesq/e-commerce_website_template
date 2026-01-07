export const siteConfig = {
  // Brand Identity
  name: "Your Store Name",
  shortName: "Your Store Name",
  description: "Premium e-commerce store built with Next.js",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "https://your-store.com/og.jpg",

  // New links section
  links: {
    twitter: "https://twitter.com/yourstore",
    github: "https://github.com/yourstore",
  },

  // Contact Information
  contact: {
    email: "support@yourstore.com",
    phone: "+1 234 567 890",
    address: "123 Commerce St, City, Country",
  },

  // Social Media Links
  social: {
    facebook: "https://facebook.com/yourstore",
    instagram: "https://instagram.com/yourstore",
    twitter: "https://twitter.com/yourstore",
    youtube: "https://youtube.com/yourstore",
    pinterest: "https://pinterest.com/yourstore",
  },

  // SEO Configuration (replaced by metadata)
  metadata: {
    title: {
      default: "Your Store Name",
      template: "%s | Your Store Name",
    },
    defaultTitle: "Your Store Name - Premium E-Commerce",
    titleTemplate: "%s | Your Store Name",
    defaultDescription:
      "Discover exquisite gold jewelry crafted with precision. Shop rings, necklaces, earrings, and more from our premium collection.",
    keywords: [
      "gold jewelry",
      "gold ornaments",
      "diamond jewelry",
      "wedding jewelry",
      "bridal jewelry",
    ],
  },

  // Branding
  branding: {
    logo: "/images/logo.svg",
    logoAlt: "/images/logo-alt.svg",
    favicon: "/favicon.ico",
    primaryColor: "#D4AF37", // Gold
    secondaryColor: "#1a1a1a", // Dark
    accentColor: "#B8860B", // Dark goldenrod
  },

  // Business Configuration
  business: {
    gst: "22AAAAA0000A1Z5",
    pan: "AAAAA0000A",
    registrationNumber: "U123456MH2024PTC000000",
  },

  // Pagination Defaults
  pagination: {
    productsPerPage: 12,
    ordersPerPage: 10,
    usersPerPage: 20,
  },

  // Image Configuration
  images: {
    productPlaceholder: "/images/product-placeholder.jpg",
    avatarPlaceholder: "/images/avatar-placeholder.jpg",
    maxUploadSize: 5 * 1024 * 1024, // 5MB
    allowedFormats: ["jpg", "jpeg", "png", "webp"],
    dimensions: {
      thumbnail: { width: 150, height: 150 },
      card: { width: 300, height: 300 },
      detail: { width: 800, height: 800 },
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
