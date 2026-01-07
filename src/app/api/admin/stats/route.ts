import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole } from "@/lib/auth";

// GET /api/admin/stats - Get dashboard statistics
export async function GET() {
  try {
    const session = await auth();
    const roleCheck = requireRole(session, ["ADMIN", "SUPER_ADMIN"]);
    if (roleCheck) return roleCheck;
    
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    
    // Get various counts and stats
    const [
      totalProducts,
      activeProducts,
      totalOrders,
      monthlyOrders,
      monthlyRevenue,
      lastMonthRevenue,
      pendingOrders,
      lowStockCount,
      totalUsers,
      newUsersThisMonth,
    ] = await Promise.all([
      db.product.count(),
      db.product.count({ where: { status: "ACTIVE" } }),
      db.order.count(),
      db.order.count({ where: { createdAt: { gte: startOfMonth } } }),
      db.order.aggregate({
        where: {
          createdAt: { gte: startOfMonth },
          paymentStatus: "PAID",
        },
        _sum: { total: true },
      }),
      db.order.aggregate({
        where: {
          createdAt: { gte: startOfLastMonth, lte: endOfLastMonth },
          paymentStatus: "PAID",
        },
        _sum: { total: true },
      }),
      db.order.count({ where: { status: "PENDING" } }),
      db.inventory.count({
        where: {
          quantity: { lte: db.inventory.fields.lowStockThreshold },
        },
      }),
      db.user.count({ where: { role: "CUSTOMER" } }),
      db.user.count({
        where: { role: "CUSTOMER", createdAt: { gte: startOfMonth } },
      }),
    ]);
    
    // Get recent orders
    const recentOrders = await db.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
      },
    });
    
    // Get top products by order count
    const topProducts = await db.orderItem.groupBy({
      by: ["productId"],
      _count: { productId: true },
      _sum: { quantity: true },
      orderBy: { _count: { productId: "desc" } },
      take: 5,
    });
    
    const topProductIds = topProducts.map((p) => p.productId);
    const topProductDetails = await db.product.findMany({
      where: { id: { in: topProductIds } },
      select: { id: true, name: true, slug: true, basePrice: true },
    });
    
    const topProductsWithDetails = topProducts.map((p) => ({
      ...topProductDetails.find((pd) => pd.id === p.productId),
      orderCount: p._count.productId,
      totalQuantity: p._sum.quantity,
    }));
    
    // Calculate revenue growth
    const currentRevenue = Number(monthlyRevenue._sum.total || 0);
    const previousRevenue = Number(lastMonthRevenue._sum.total || 0);
    const revenueGrowth = previousRevenue > 0
      ? ((currentRevenue - previousRevenue) / previousRevenue) * 100
      : 0;
    
    return NextResponse.json({
      products: {
        total: totalProducts,
        active: activeProducts,
      },
      orders: {
        total: totalOrders,
        thisMonth: monthlyOrders,
        pending: pendingOrders,
      },
      revenue: {
        thisMonth: currentRevenue,
        lastMonth: previousRevenue,
        growth: Math.round(revenueGrowth * 10) / 10,
      },
      inventory: {
        lowStock: lowStockCount,
      },
      users: {
        total: totalUsers,
        newThisMonth: newUsersThisMonth,
      },
      recentOrders: recentOrders.map((order) => ({
        id: order.id,
        orderNumber: order.orderNumber,
        customer: order.user.name || order.user.email,
        total: order.total,
        status: order.status,
        paymentStatus: order.paymentStatus,
        createdAt: order.createdAt,
      })),
      topProducts: topProductsWithDetails,
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch statistics" },
      { status: 500 }
    );
  }
}
