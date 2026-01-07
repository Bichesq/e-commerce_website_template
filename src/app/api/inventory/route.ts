import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole } from "@/lib/auth";

// GET /api/inventory - List inventory (Admin only)
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    const roleCheck = requireRole(session, ["ADMIN", "SUPER_ADMIN"]);
    if (roleCheck) return roleCheck;
    
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status"); // low, out, all
    const search = searchParams.get("search");
    
    const where: Record<string, unknown> = {};
    
    if (search) {
      where.OR = [
        { sku: { contains: search, mode: "insensitive" } },
        { product: { name: { contains: search, mode: "insensitive" } } },
      ];
    }
    
    const inventory = await db.inventory.findMany({
      where,
      include: {
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            status: true,
            images: { take: 1 },
          },
        },
      },
      orderBy: { quantity: "asc" },
    });
    
    // Calculate available stock and filter by status
    let formattedInventory = inventory.map((inv) => {
      const available = inv.quantity - inv.reservedQty;
      let stockStatus: "normal" | "low" | "critical" | "out" = "normal";
      
      if (available <= 0) {
        stockStatus = "out";
      } else if (available <= inv.lowStockThreshold / 2) {
        stockStatus = "critical";
      } else if (available <= inv.lowStockThreshold) {
        stockStatus = "low";
      }
      
      return {
        id: inv.id,
        sku: inv.sku,
        productId: inv.productId,
        product: {
          ...inv.product,
          image: inv.product.images[0]?.url || null,
        },
        quantity: inv.quantity,
        reservedQty: inv.reservedQty,
        available,
        lowStockThreshold: inv.lowStockThreshold,
        status: stockStatus,
      };
    });
    
    // Filter by status
    if (status === "low") {
      formattedInventory = formattedInventory.filter(
        (inv) => inv.status === "low" || inv.status === "critical"
      );
    } else if (status === "out") {
      formattedInventory = formattedInventory.filter((inv) => inv.status === "out");
    }
    
    // Summary stats
    const summary = {
      total: inventory.length,
      lowStock: formattedInventory.filter(
        (inv) => inv.status === "low" || inv.status === "critical"
      ).length,
      outOfStock: formattedInventory.filter((inv) => inv.status === "out").length,
    };
    
    return NextResponse.json({
      inventory: formattedInventory,
      summary,
    });
  } catch (error) {
    console.error("Error fetching inventory:", error);
    return NextResponse.json(
      { error: "Failed to fetch inventory" },
      { status: 500 }
    );
  }
}

// PUT /api/inventory - Adjust stock (Admin only)
export async function PUT(request: NextRequest) {
  try {
    const session = await auth();
    const roleCheck = requireRole(session, ["ADMIN", "SUPER_ADMIN"]);
    if (roleCheck) return roleCheck;
    
    const body = await request.json();
    const { productId, adjustment, reason } = body;
    
    const inventory = await db.inventory.findUnique({
      where: { productId },
    });
    
    if (!inventory) {
      return NextResponse.json({ error: "Inventory not found" }, { status: 404 });
    }
    
    const newQuantity = inventory.quantity + adjustment;
    if (newQuantity < 0) {
      return NextResponse.json(
        { error: "Cannot reduce stock below 0" },
        { status: 400 }
      );
    }
    
    // Update inventory
    const updatedInventory = await db.inventory.update({
      where: { productId },
      data: {
        quantity: newQuantity,
        lastRestocked: adjustment > 0 ? new Date() : undefined,
      },
    });
    
    // Log the adjustment using InventoryMovement
    await db.inventoryMovement.create({
      data: {
        inventoryId: inventory.id,
        type: adjustment > 0 ? "ADJUSTMENT" : "ADJUSTMENT",
        quantity: adjustment,
        notes: reason || `Stock adjusted by ${adjustment > 0 ? "+" : ""}${adjustment}`,
        createdBy: session!.user!.id!,
      },
    });
    
    return NextResponse.json({
      message: "Stock updated successfully",
      inventory: updatedInventory,
    });
  } catch (error) {
    console.error("Error adjusting inventory:", error);
    return NextResponse.json(
      { error: "Failed to adjust inventory" },
      { status: 500 }
    );
  }
}
