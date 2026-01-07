import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole } from "@/lib/auth";

// GET /api/categories - List all categories
export async function GET() {
  try {
    const categories = await db.category.findMany({
      where: { isActive: true },
      include: {
        parent: { select: { id: true, name: true, slug: true } },
        children: {
          where: { isActive: true },
          select: { id: true, name: true, slug: true, image: true },
        },
        _count: { select: { products: true } },
      },
      orderBy: { name: "asc" },
    });
    
    // Build hierarchical structure
    const rootCategories = categories.filter((c) => !c.parentId);
    const formattedCategories = rootCategories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description,
      image: category.image,
      productCount: category._count.products,
      children: category.children.map((child) => {
        const childCategory = categories.find((c) => c.id === child.id);
        return {
          id: child.id,
          name: child.name,
          slug: child.slug,
          image: child.image,
          productCount: childCategory?._count.products || 0,
        };
      }),
    }));
    
    return NextResponse.json(formattedCategories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}

// POST /api/categories - Create category (Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    const roleCheck = requireRole(session, ["ADMIN", "SUPER_ADMIN"]);
    if (roleCheck) return roleCheck;
    
    const body = await request.json();
    const { name, description, image, parentId, metaTitle, metaDescription } = body;
    
    // Generate slug
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    
    // Check if slug exists
    const existingCategory = await db.category.findUnique({ where: { slug } });
    const finalSlug = existingCategory ? `${slug}-${Date.now()}` : slug;
    
    const category = await db.category.create({
      data: {
        name,
        slug: finalSlug,
        description,
        image,
        parentId: parentId || null,
      },
      include: {
        parent: { select: { id: true, name: true } },
      },
    });
    
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json(
      { error: "Failed to create category" },
      { status: 500 }
    );
  }
}
