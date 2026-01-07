import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";

// GET /api/vendor/payouts - Get vendor's payout history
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
    
    const [payouts, total] = await Promise.all([
      db.vendorPayout.findMany({
        where: { vendorId: vendor.id },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.vendorPayout.count({ where: { vendorId: vendor.id } }),
    ]);
    
    // Calculate totals
    const completedPayouts = await db.vendorPayout.findMany({
      where: { vendorId: vendor.id, status: "COMPLETED" },
    });
    
    const pendingPayouts = await db.vendorPayout.findMany({
      where: { vendorId: vendor.id, status: "PENDING" },
    });
    
    const totalPaid = completedPayouts.reduce((sum, p) => sum + Number(p.amount), 0);
    const pendingAmount = pendingPayouts.reduce((sum, p) => sum + Number(p.amount), 0);
    
    // Calculate total earnings from orders
    const vendorOrders = await db.orderItem.findMany({
      where: { vendorId: vendor.id },
      include: { order: true },
    });
    
    const commissionRate = Number(vendor.commissionRate) / 100;
    const totalEarnings = vendorOrders
      .filter(item => item.order.paymentStatus === "PAID")
      .reduce((sum, item) => sum + Number(item.total) * (1 - commissionRate), 0);
    
    // Monthly earnings breakdown (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const monthlyEarnings: Record<string, number> = {};
    vendorOrders
      .filter(item => 
        item.order.paymentStatus === "PAID" && 
        new Date(item.order.createdAt) >= sixMonthsAgo
      )
      .forEach(item => {
        const monthKey = new Date(item.order.createdAt).toLocaleString('default', { 
          month: 'short', 
          year: 'numeric' 
        });
        monthlyEarnings[monthKey] = (monthlyEarnings[monthKey] || 0) + 
          Number(item.total) * (1 - commissionRate);
      });
    
    const earningsByMonth = Object.entries(monthlyEarnings)
      .map(([month, earnings]) => ({ month, earnings: Math.round(earnings) }))
      .reverse();
    
    return NextResponse.json({
      payouts: payouts.map(p => ({
        id: p.id,
        amount: Number(p.amount),
        periodStart: p.periodStart,
        periodEnd: p.periodEnd,
        status: p.status.toLowerCase(),
        transactionId: p.transactionId,
        processedAt: p.processedAt,
        createdAt: p.createdAt,
      })),
      stats: {
        totalEarnings: Math.round(totalEarnings),
        totalPaid: Math.round(totalPaid),
        pendingPayout: Math.round(pendingAmount),
        commissionRate: Number(vendor.commissionRate),
      },
      earningsByMonth,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching vendor payouts:", error);
    return NextResponse.json(
      { error: "Failed to fetch payouts" },
      { status: 500 }
    );
  }
}

// POST /api/vendor/payouts - Request a payout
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
    
    // Check if there's already a pending payout
    const existingPending = await db.vendorPayout.findFirst({
      where: { vendorId: vendor.id, status: "PENDING" },
    });
    
    if (existingPending) {
      return NextResponse.json(
        { error: "You already have a pending payout request" },
        { status: 400 }
      );
    }
    
    // Calculate available balance
    const vendorOrders = await db.orderItem.findMany({
      where: { vendorId: vendor.id },
      include: { order: true },
    });
    
    const completedPayouts = await db.vendorPayout.findMany({
      where: { vendorId: vendor.id, status: { in: ["COMPLETED", "PENDING"] } },
    });
    
    const commissionRate = Number(vendor.commissionRate) / 100;
    const totalEarnings = vendorOrders
      .filter(item => item.order.paymentStatus === "PAID")
      .reduce((sum, item) => sum + Number(item.total) * (1 - commissionRate), 0);
    
    const totalWithdrawn = completedPayouts.reduce((sum, p) => sum + Number(p.amount), 0);
    const availableBalance = totalEarnings - totalWithdrawn;
    
    if (availableBalance < 1000) {
      return NextResponse.json(
        { error: "Minimum payout amount is ₹1,000" },
        { status: 400 }
      );
    }
    
    // Create payout request
    const now = new Date();
    const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const periodEnd = now;
    
    const payout = await db.vendorPayout.create({
      data: {
        vendorId: vendor.id,
        amount: Math.round(availableBalance),
        status: "PENDING",
        periodStart,
        periodEnd,
      },
    });
    
    return NextResponse.json({
      message: "Payout request submitted successfully",
      payout: {
        id: payout.id,
        amount: Number(payout.amount),
        status: payout.status.toLowerCase(),
      },
    }, { status: 201 });
  } catch (error) {
    console.error("Error requesting payout:", error);
    return NextResponse.json(
      { error: "Failed to request payout" },
      { status: 500 }
    );
  }
}
