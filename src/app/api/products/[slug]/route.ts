import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole } from "@/lib/auth";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

// GET /api/products/[slug] - Get single product
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;
    
    const product = await db.product.findUnique({
      where: { slug },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        productType: { select: { id: true, name: true } },
        images: { orderBy: { sortOrder: "asc" } },
        inventory: { select: { quantity: true, reservedQty: true, lowStockThreshold: true, sku: true } },
      },
    });
    
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    
    // Get related products
    const relatedProducts = await db.product.findMany({
      where: {
        categoryId: product.categoryId,
        id: { not: product.id },
        status: "ACTIVE",
      },
      include: {
        images: { take: 1 },
        category: { select: { name: true } },
      },
      take: 4,
    });
    
    const formattedProduct = {
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      shortDescription: product.shortDescription,
      sku: product.inventory?.sku || null,
      price: Number(product.basePrice),
      salePrice: product.salePrice ? Number(product.salePrice) : null,
      images: product.images.map((img) => ({
        url: img.url,
        alt: img.alt,
      })),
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
      metaTitle: product.metaTitle,
      metaDescription: product.metaDescription,
      relatedProducts: relatedProducts.map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: Number(p.basePrice),
        salePrice: p.salePrice ? Number(p.salePrice) : null,
        image: p.images[0]?.url || null,
        category: p.category?.name,
      })),
    };
    
    return NextResponse.json(formattedProduct);
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}

// PUT /api/products/[slug] - Update product (Admin only)
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    const roleCheck = requireRole(session, ["ADMIN", "SUPER_ADMIN"]);
    if (roleCheck) return roleCheck;
    
    const { slug } = await params;
    const body = await request.json();
    
    const existingProduct = await db.product.findUnique({ where: { slug } });
    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    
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
      status,
      isFeatured,
      metaTitle,
      metaDescription,
    } = body;
    
    // Generate new slug if name changed
    let newSlug = slug;
    if (name && name !== existingProduct.name) {
      newSlug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const slugExists = await db.product.findFirst({
        where: { slug: newSlug, id: { not: existingProduct.id } },
      });
      if (slugExists) {
        newSlug = `${newSlug}-${Date.now()}`;
      }
    }
    
    // Update images if provided
    if (images) {
      await db.productImage.deleteMany({ where: { productId: existingProduct.id } });
      await db.productImage.createMany({
        data: images.map((img: { url: string; alt?: string }, index: number) => ({
          productId: existingProduct.id,
          url: img.url,
          alt: img.alt || name || existingProduct.name,
          sortOrder: index,
        })),
      });
    }
    
    const product = await db.product.update({
      where: { slug },
      data: {
        name,
        slug: newSlug,
        description,
        shortDescription,
        basePrice,
        salePrice,
        categoryId,
        productTypeId,
        attributes,
        status,
        isFeatured,
        metaTitle,
        metaDescription,
      },
      include: {
        category: true,
        productType: true,
        images: true,
      },
    });
    
    return NextResponse.json(product);
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

// DELETE /api/products/[slug] - Delete product (Admin only)
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    const roleCheck = requireRole(session, ["ADMIN", "SUPER_ADMIN"]);
    if (roleCheck) return roleCheck;
    
    const { slug } = await params;
    
    const product = await db.product.findUnique({ where: { slug } });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    
    // Soft delete by changing status
    await db.product.update({
      where: { slug },
      data: { status: "ARCHIVED" },
    });
    
    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
