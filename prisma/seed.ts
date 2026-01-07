import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // ==========================================
  // CURRENCIES
  // ==========================================
  console.log("Creating currencies...");
  
  const currencies = [
    { code: "INR", name: "Indian Rupee", symbol: "₹", exchangeRate: 1, isBase: true },
    { code: "USD", name: "US Dollar", symbol: "$", exchangeRate: 0.012, isBase: false },
    { code: "EUR", name: "Euro", symbol: "€", exchangeRate: 0.011, isBase: false },
    { code: "GBP", name: "British Pound", symbol: "£", exchangeRate: 0.0095, isBase: false },
    { code: "AED", name: "UAE Dirham", symbol: "د.إ", exchangeRate: 0.044, isBase: false },
  ];

  for (const currency of currencies) {
    await prisma.currency.upsert({
      where: { code: currency.code },
      update: currency,
      create: currency,
    });
  }

  // ==========================================
  // ADMIN USER
  // ==========================================
  console.log("Creating admin user...");
  
  const adminPassword = await bcrypt.hash("Admin@123", 12);
  
  const admin = await prisma.user.upsert({
    where: { email: "admin@template.local" },
    update: {},
    create: {
      email: "admin@template.local",
      name: "Admin User",
      passwordHash: adminPassword,
      role: "SUPER_ADMIN",
      emailVerified: new Date(),
      isActive: true,
    },
  });

  console.log(`Admin user created: ${admin.email}`);

  // ==========================================
  // PRODUCT TYPES WITH ATTRIBUTES
  // ==========================================
  console.log("Creating product types and attributes...");

  // Jewelry Product Type
  const jewelryType = await prisma.productType.upsert({
    where: { slug: "jewelry" },
    update: {},
    create: {
      name: "Jewelry",
      slug: "jewelry",
      description: "Gold and diamond jewelry items",
      isActive: true,
    },
  });

  const jewelryAttributes = [
    { name: "Gold Purity", slug: "gold_purity", type: "SELECT" as const, isRequired: true, isFilterable: true, options: ["22K", "24K", "18K", "14K"], sortOrder: 1 },
    { name: "Weight", slug: "weight", type: "NUMBER" as const, isRequired: true, isFilterable: true, unit: "grams", sortOrder: 2 },
    { name: "Stone Type", slug: "stone_type", type: "SELECT" as const, isRequired: false, isFilterable: true, options: ["None", "Diamond", "Ruby", "Emerald", "Sapphire", "Pearl"], sortOrder: 3 },
    { name: "Stone Weight", slug: "stone_weight", type: "NUMBER" as const, isRequired: false, isFilterable: false, unit: "carats", sortOrder: 4 },
    { name: "Hallmark", slug: "hallmark", type: "BOOLEAN" as const, isRequired: false, isFilterable: true, sortOrder: 5 },
  ];

  for (const attr of jewelryAttributes) {
    await prisma.productTypeAttribute.upsert({
      where: { productTypeId_slug: { productTypeId: jewelryType.id, slug: attr.slug } },
      update: attr,
      create: { ...attr, productTypeId: jewelryType.id },
    });
  }

  // Apparel Product Type (for demonstrating flexibility)
  const apparelType = await prisma.productType.upsert({
    where: { slug: "apparel" },
    update: {},
    create: {
      name: "Apparel",
      slug: "apparel",
      description: "Clothing and accessories",
      isActive: true,
    },
  });

  const apparelAttributes = [
    { name: "Size", slug: "size", type: "SELECT" as const, isRequired: true, isFilterable: true, options: ["XS", "S", "M", "L", "XL", "XXL"], sortOrder: 1 },
    { name: "Color", slug: "color", type: "COLOR" as const, isRequired: true, isFilterable: true, sortOrder: 2 },
    { name: "Material", slug: "material", type: "SELECT" as const, isRequired: true, isFilterable: true, options: ["Cotton", "Silk", "Wool", "Polyester", "Linen"], sortOrder: 3 },
  ];

  for (const attr of apparelAttributes) {
    await prisma.productTypeAttribute.upsert({
      where: { productTypeId_slug: { productTypeId: apparelType.id, slug: attr.slug } },
      update: attr,
      create: { ...attr, productTypeId: apparelType.id },
    });
  }

  // ==========================================
  // CATEGORIES
  // ==========================================
  console.log("Creating categories...");

  const categories = [
    { name: "Rings", slug: "rings", description: "Engagement rings, wedding bands, and fashion rings" },
    { name: "Necklaces", slug: "necklaces", description: "Chains, pendants, and statement necklaces" },
    { name: "Earrings", slug: "earrings", description: "Studs, hoops, and drop earrings" },
    { name: "Bracelets", slug: "bracelets", description: "Bangles, cuffs, and chain bracelets" },
    { name: "Anklets", slug: "anklets", description: "Traditional and modern anklets" },
    { name: "Coins", slug: "coins", description: "Gold coins and bars" },
  ];

  const createdCategories: Record<string, string> = {};
  
  for (const cat of categories) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: { ...cat, isActive: true },
    });
    createdCategories[cat.slug] = category.id;
  }

  // Subcategories
  const subcategories = [
    { name: "Engagement Rings", slug: "engagement-rings", parentId: createdCategories["rings"] },
    { name: "Wedding Bands", slug: "wedding-bands", parentId: createdCategories["rings"] },
    { name: "Fashion Rings", slug: "fashion-rings", parentId: createdCategories["rings"] },
    { name: "Chain Necklaces", slug: "chain-necklaces", parentId: createdCategories["necklaces"] },
    { name: "Pendant Necklaces", slug: "pendant-necklaces", parentId: createdCategories["necklaces"] },
    { name: "Stud Earrings", slug: "stud-earrings", parentId: createdCategories["earrings"] },
    { name: "Hoop Earrings", slug: "hoop-earrings", parentId: createdCategories["earrings"] },
  ];

  for (const subcat of subcategories) {
    await prisma.category.upsert({
      where: { slug: subcat.slug },
      update: subcat,
      create: { ...subcat, isActive: true },
    });
  }

  // ==========================================
  // SAMPLE PRODUCTS
  // ==========================================
  console.log("Creating sample products...");

  const sampleProducts = [
    {
      name: "Classic Gold Wedding Ring",
      slug: "classic-gold-wedding-ring",
      shortDescription: "Timeless 22K gold wedding band",
      description: "A beautifully crafted classic wedding ring made from 22K pure gold. Perfect for your special day.",
      basePrice: 45000,
      categoryId: createdCategories["rings"],
      productTypeId: jewelryType.id,
      attributes: { gold_purity: "22K", weight: 8.5, hallmark: true, stone_type: "None" },
      status: "ACTIVE" as const,
      isFeatured: true,
    },
    {
      name: "Diamond Solitaire Ring",
      slug: "diamond-solitaire-ring",
      shortDescription: "Elegant 18K gold ring with diamond",
      description: "Stunning 18K gold ring featuring a brilliant-cut diamond. An ideal engagement ring.",
      basePrice: 125000,
      categoryId: createdCategories["rings"],
      productTypeId: jewelryType.id,
      attributes: { gold_purity: "18K", weight: 5.2, hallmark: true, stone_type: "Diamond", stone_weight: 0.5 },
      status: "ACTIVE" as const,
      isFeatured: true,
    },
    {
      name: "Traditional Gold Necklace",
      slug: "traditional-gold-necklace",
      shortDescription: "Exquisite 22K bridal necklace",
      description: "A magnificent traditional necklace crafted in 22K gold, perfect for weddings and special occasions.",
      basePrice: 285000,
      categoryId: createdCategories["necklaces"],
      productTypeId: jewelryType.id,
      attributes: { gold_purity: "22K", weight: 45, hallmark: true, stone_type: "Ruby", stone_weight: 2.5 },
      status: "ACTIVE" as const,
      isFeatured: true,
    },
    {
      name: "Gold Stud Earrings",
      slug: "gold-stud-earrings",
      shortDescription: "Simple and elegant 24K studs",
      description: "Pure 24K gold stud earrings. Simple, elegant, and perfect for everyday wear.",
      basePrice: 18000,
      categoryId: createdCategories["earrings"],
      productTypeId: jewelryType.id,
      attributes: { gold_purity: "24K", weight: 2.8, hallmark: true, stone_type: "None" },
      status: "ACTIVE" as const,
      isFeatured: false,
    },
    {
      name: "Gold Bangle Set",
      slug: "gold-bangle-set",
      shortDescription: "Set of 4 traditional bangles",
      description: "Beautiful set of 4 traditional gold bangles in 22K gold with intricate designs.",
      basePrice: 165000,
      categoryId: createdCategories["bracelets"],
      productTypeId: jewelryType.id,
      attributes: { gold_purity: "22K", weight: 32, hallmark: true, stone_type: "None" },
      status: "ACTIVE" as const,
      isFeatured: true,
    },
  ];

  for (const productData of sampleProducts) {
    const product = await prisma.product.upsert({
      where: { slug: productData.slug },
      update: productData,
      create: {
        ...productData,
        currency: "INR",
      },
    });

    // Create inventory for each product
    await prisma.inventory.upsert({
      where: { productId: product.id },
      update: { quantity: 10 },
      create: {
        productId: product.id,
        sku: `SKU-${product.slug.toUpperCase().replace(/-/g, "")}`,
        quantity: 10,
        lowStockThreshold: 3,
        reorderPoint: 2,
        reorderQty: 10,
      },
    });
  }

  // ==========================================
  // SAMPLE COUPONS
  // ==========================================
  console.log("Creating sample coupons...");

  const coupons = [
    {
      code: "WELCOME10",
      description: "10% off for new customers",
      type: "PERCENTAGE" as const,
      value: 10,
      minOrderValue: 5000,
      maxDiscount: 2500,
      usageLimit: 100,
      isActive: true,
    },
    {
      code: "FLAT500",
      description: "Flat ₹500 off on orders above ₹10,000",
      type: "FIXED" as const,
      value: 500,
      minOrderValue: 10000,
      usageLimit: 50,
      isActive: true,
    },
  ];

  for (const coupon of coupons) {
    await prisma.coupon.upsert({
      where: { code: coupon.code },
      update: coupon,
      create: coupon,
    });
  }

  // ==========================================
  // SITE SETTINGS
  // ==========================================
  console.log("Creating site settings...");

  const settings = [
    { key: "store_name", value: "E-Commerce Template", group: "general" },
    { key: "store_email", value: "support@template.local", group: "general" },
    { key: "store_phone", value: "+91 98765 43210", group: "general" },
    { key: "tax_rate", value: 3, group: "tax" }, // GST for gold
    { key: "shipping_free_threshold", value: 10000, group: "shipping" },
    { key: "shipping_base_rate", value: 150, group: "shipping" },
  ];

  for (const setting of settings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: { value: setting.value, group: setting.group },
      create: { key: setting.key, value: setting.value, group: setting.group },
    });
  }

  console.log("✅ Database seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
