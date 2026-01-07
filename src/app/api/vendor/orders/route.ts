import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";

// GET /api/vendor/orders - Get vendor's orders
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
    const status = searchParams.get("status");
    
    const where: Record<string, unknown> = { vendorId: vendor.id };
    
    if (status && status !== "all") {
      where.order = { status: status.toUpperCase() };
    }
    
    const [orderItems, total] = await Promise.all([
      db.orderItem.findMany({
        where,
        include: {
          order: {
            include: {
              user: { select: { name: true, email: true } },
            },
          },
          product: {
            select: { name: true, slug: true, images: { take: 1 } },
          },
        },
        orderBy: { order: { createdAt: "desc" } },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.orderItem.count({ where }),
    ]);
    
    const commissionRate = Number(vendor.commissionRate) / 100;
    
    const formattedOrders = orderItems.map((item) => ({
      id: item.order.id,
      orderNumber: item.order.orderNumber,
      product: {
        id: item.productId,
        name: item.product.name,
        slug: item.product.slug,
        image: item.product.images[0]?.url || null,
      },
      customer: {
        name: item.order.user.name,
        email: item.order.user.email,
      },
      quantity: item.quantity,
      amount: Number(item.total),
      commission: Math.round(Number(item.total) * commissionRate),
      netAmount: Math.round(Number(item.total) * (1 - commissionRate)),
      status: item.order.status.toLowerCase(),
      paymentStatus: item.order.paymentStatus.toLowerCase(),
      date: item.order.createdAt,
    }));
    
    // Calculate stats
    const allVendorItems = await db.orderItem.findMany({
      where: { vendorId: vendor.id },
      include: { order: true },
    });
    
    const stats = {
      total: allVendorItems.length,
      pending: allVendorItems.filter(i => i.order.status === "PENDING").length,
      processing: allVendorItems.filter(i => i.order.status === "PROCESSING").length,
      shipped: allVendorItems.filter(i => i.order.status === "SHIPPED").length,
      delivered: allVendorItems.filter(i => i.order.status === "DELIVERED").length,
    };
    
    return NextResponse.json({
      orders: formattedOrders,
      stats,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching vendor orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
