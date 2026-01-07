import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole } from "@/lib/auth";

// GET /api/vendor/stats - Get vendor dashboard stats
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    // Check if user is a vendor
    const vendor = await db.vendor.findUnique({
      where: { userId: session.user.id },
    });
    
    if (!vendor) {
      return NextResponse.json({ error: "Vendor account not found" }, { status: 404 });
    }
    
    // Get product stats
    const [totalProducts, activeProducts] = await Promise.all([
      db.product.count({ where: { vendorId: vendor.id } }),
      db.product.count({ where: { vendorId: vendor.id, status: "ACTIVE" } }),
    ]);
    
    // Get order stats
    const vendorOrders = await db.orderItem.findMany({
      where: { vendorId: vendor.id },
      include: { order: true },
    });
    
    const totalOrders = vendorOrders.length;
    const pendingOrders = vendorOrders.filter(
      (item) => item.order.status === "PENDING" || item.order.status === "CONFIRMED"
    ).length;
    
    // Calculate earnings
    const totalEarnings = vendorOrders.reduce((sum, item) => {
      if (item.order.paymentStatus === "PAID") {
        return sum + Number(item.total);
      }
      return sum;
    }, 0);
    
    // Calculate commission (based on vendor's commission rate)
    const commissionRate = Number(vendor.commissionRate) / 100;
    const totalCommission = totalEarnings * commissionRate;
    const netEarnings = totalEarnings - totalCommission;
    
    // Get this month's earnings
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    
    const thisMonthOrders = vendorOrders.filter(
      (item) => new Date(item.order.createdAt) >= startOfMonth && item.order.paymentStatus === "PAID"
    );
    const thisMonthEarnings = thisMonthOrders.reduce(
      (sum, item) => sum + Number(item.total) * (1 - commissionRate),
      0
    );
    
    // Get pending payouts
    const pendingPayouts = await db.vendorPayout.findMany({
      where: { vendorId: vendor.id, status: "PENDING" },
    });
    const pendingPayoutAmount = pendingPayouts.reduce(
      (sum, p) => sum + Number(p.amount),
      0
    );
    
    // Get top products
    const topProducts = await db.orderItem.groupBy({
      by: ["productId"],
      where: { vendorId: vendor.id },
      _sum: { quantity: true, total: true },
      orderBy: { _sum: { total: "desc" } },
      take: 5,
    });
    
    const topProductIds = topProducts.map((p) => p.productId);
    const productDetails = await db.product.findMany({
      where: { id: { in: topProductIds } },
      select: { id: true, name: true, slug: true, soldCount: true, viewCount: true },
    });
    
    const topProductsWithDetails = topProducts.map((p) => {
      const product = productDetails.find((pd) => pd.id === p.productId);
      return {
        productId: p.productId,
        name: product?.name || "Unknown",
        slug: product?.slug,
        sales: p._sum.quantity || 0,
        revenue: Number(p._sum.total || 0),
        views: product?.viewCount || 0,
      };
    });
    
    // Recent orders
    const recentOrders = await db.orderItem.findMany({
      where: { vendorId: vendor.id },
      include: {
        order: {
          include: {
            user: { select: { name: true } },
          },
        },
        product: { select: { name: true, slug: true } },
      },
      orderBy: { order: { createdAt: "desc" } },
      take: 5,
    });
    
    return NextResponse.json({
      vendor: {
        id: vendor.id,
        businessName: vendor.businessName,
        slug: vendor.slug,
        commissionRate: Number(vendor.commissionRate),
        isVerified: vendor.isVerified,
        rating: vendor.rating ? Number(vendor.rating) : null,
      },
      stats: {
        totalProducts,
        activeProducts,
        totalOrders,
        pendingOrders,
        totalEarnings: Math.round(netEarnings),
        thisMonthEarnings: Math.round(thisMonthEarnings),
        pendingPayout: Math.round(pendingPayoutAmount),
      },
      topProducts: topProductsWithDetails,
      recentOrders: recentOrders.map((item) => ({
        id: item.order.id,
        orderNumber: item.order.orderNumber,
        productName: item.product.name,
        customerName: item.order.user.name,
        quantity: item.quantity,
        amount: Number(item.total),
        status: item.order.status,
        date: item.order.createdAt,
      })),
    });
  } catch (error) {
    console.error("Error fetching vendor stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch vendor stats" },
      { status: 500 }
    );
  }
}
