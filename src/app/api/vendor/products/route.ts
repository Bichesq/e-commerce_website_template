import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";

// GET /api/vendor/products - Get vendor's products
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const vendor = await db.vendor.findUnique({
      where: { userId: session.user.id },
    });
    
    if (!vendor) {
      return NextResponse.json({ error: "Vendor account not found" }, { status: 404 });
    }
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status");
    
    const where: Record<string, unknown> = { vendorId: vendor.id };
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
      ];
    }
    
    if (status && status !== "all") {
      where.status = status.toUpperCase();
    }
    
    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        include: {
          category: { select: { name: true } },
          images: { take: 1 },
          inventory: { select: { quantity: true, reservedQty: true } },
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.product.count({ where }),
    ]);
    
    const formattedProducts = products.map((product) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: Number(product.basePrice),
      salePrice: product.salePrice ? Number(product.salePrice) : null,
      image: product.images[0]?.url || null,
      category: product.category.name,
      status: product.status.toLowerCase(),
      stock: product.inventory 
        ? product.inventory.quantity - product.inventory.reservedQty 
        : 0,
      views: product.viewCount,
      orders: product.soldCount,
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
    console.error("Error fetching vendor products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/vendor/products - Create new product
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const vendor = await db.vendor.findUnique({
      where: { userId: session.user.id },
    });
    
    if (!vendor) {
      return NextResponse.json({ error: "Vendor account not found" }, { status: 404 });
    }
    
    if (vendor.status !== "APPROVED") {
      return NextResponse.json(
        { error: "Your vendor account is not approved yet" },
        { status: 403 }
      );
    }
    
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
      status = "DRAFT",
    } = body;
    
    // Generate slug
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    
    const existingProduct = await db.product.findUnique({ where: { slug } });
    const finalSlug = existingProduct ? `${slug}-${Date.now()}` : slug;
    
    const product = await db.product.create({
      data: {
        vendorId: vendor.id,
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
        images: true,
      },
    });
    
    // Create inventory record
    const sku = `V${vendor.id.slice(-4).toUpperCase()}-${product.id.slice(-6).toUpperCase()}`;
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
