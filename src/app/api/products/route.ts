import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole } from "@/lib/auth";

// GET /api/products - List products with filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category");
    const productType = searchParams.get("productType");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") || "newest";
    const featured = searchParams.get("featured") === "true";
    const status = searchParams.get("status");
    
    // Build where clause
    const where: Record<string, unknown> = {};
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }
    
    if (category) {
      where.categoryId = category;
    }
    
    if (productType) {
      where.productTypeId = productType;
    }
    
    if (status) {
      where.status = status;
    } else {
      where.status = "ACTIVE";
    }
    
    if (featured) {
      where.isFeatured = true;
    }
    
    if (minPrice || maxPrice) {
      where.basePrice = {};
      if (minPrice) {
        (where.basePrice as Record<string, number>).gte = parseFloat(minPrice);
      }
      if (maxPrice) {
        (where.basePrice as Record<string, number>).lte = parseFloat(maxPrice);
      }
    }
    
    // Build orderBy
    let orderBy: Record<string, string> = {};
    switch (sort) {
      case "price-low":
        orderBy = { basePrice: "asc" };
        break;
      case "price-high":
        orderBy = { basePrice: "desc" };
        break;
      case "name-asc":
        orderBy = { name: "asc" };
        break;
      case "name-desc":
        orderBy = { name: "desc" };
        break;
      case "popular":
        orderBy = { soldCount: "desc" };
        break;
      default:
        orderBy = { createdAt: "desc" };
    }
    
    // Get products with pagination
    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          productType: { select: { id: true, name: true } },
          images: { orderBy: { sortOrder: "asc" }, take: 1 },
          inventory: { select: { quantity: true, reservedQty: true } },
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.product.count({ where }),
    ]);
    
    // Transform response
    const formattedProducts = products.map((product) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: Number(product.basePrice),
      salePrice: product.salePrice ? Number(product.salePrice) : null,
      image: product.images[0]?.url || null,
      category: product.category,
      productType: product.productType,
      attributes: product.attributes,
      rating: product.avgRating ? Number(product.avgRating) : null,
      reviewCount: product.reviewCount,
      inStock: product.inventory 
        ? product.inventory.quantity - product.inventory.reservedQty > 0 
        : false,
      stockQty: product.inventory 
        ? product.inventory.quantity - product.inventory.reservedQty 
        : 0,
      isFeatured: product.isFeatured,
      isNew: new Date(product.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    }));
    
    return NextResponse.json({
      products: formattedProducts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/products - Create new product (Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    const roleCheck = requireRole(session, ["ADMIN", "SUPER_ADMIN"]);
    if (roleCheck) return roleCheck;
    
    const body = await request.json();
    const {
      name,
      description,
      shortDescription,
      basePrice,
      salePrice,
      categoryId,
      productTypeId,
      attributes,
      images,
      status = "ACTIVE",
      isFeatured = false,
      metaTitle,
      metaDescription,
    } = body;
    
    // Generate slug from name
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    
    // Check if slug exists
    const existingProduct = await db.product.findUnique({ where: { slug } });
    const finalSlug = existingProduct ? `${slug}-${Date.now()}` : slug;
    
    // Create product
    const product = await db.product.create({
      data: {
        name,
        slug: finalSlug,
        description,
        shortDescription,
        basePrice,
        salePrice,
        categoryId,
        productTypeId,
        attributes: attributes || {},
        status,
        isFeatured,
        metaTitle: metaTitle || name,
        metaDescription: metaDescription || shortDescription,
        images: images?.length
          ? {
              create: images.map((img: { url: string; alt?: string }, index: number) => ({
                url: img.url,
                alt: img.alt || name,
                sortOrder: index,
              })),
            }
          : undefined,
      },
      include: {
        category: true,
        productType: true,
        images: true,
      },
    });
    
    // Create inventory record with unique sku
    const sku = `SKU-${product.id.slice(-8).toUpperCase()}`;
    await db.inventory.create({
      data: {
        productId: product.id,
        sku,
        quantity: 0,
        reservedQty: 0,
        lowStockThreshold: 10,
      },
    });
    
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
