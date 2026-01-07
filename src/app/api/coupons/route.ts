import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole } from "@/lib/auth";

// GET /api/coupons - List coupons (Admin only)
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    const roleCheck = requireRole(session, ["ADMIN", "SUPER_ADMIN"]);
    if (roleCheck) return roleCheck;
    
    const coupons = await db.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });
    
    return NextResponse.json(coupons);
  } catch (error) {
    console.error("Error fetching coupons:", error);
    return NextResponse.json(
      { error: "Failed to fetch coupons" },
      { status: 500 }
    );
  }
}

// POST /api/coupons - Create coupon (Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    const roleCheck = requireRole(session, ["ADMIN", "SUPER_ADMIN"]);
    if (roleCheck) return roleCheck;
    
    const body = await request.json();
    const {
      code,
      description,
      type,
      value,
      minOrderValue,
      maxDiscount,
      usageLimit,
      expiresAt,
    } = body;
    
    // Check if code already exists
    const existingCoupon = await db.coupon.findUnique({ where: { code } });
    if (existingCoupon) {
      return NextResponse.json(
        { error: "Coupon code already exists" },
        { status: 400 }
      );
    }
    
    const coupon = await db.coupon.create({
      data: {
        code: code.toUpperCase(),
        description,
        type,
        value,
        minOrderValue: minOrderValue || null,
        maxDiscount: maxDiscount || null,
        usageLimit: usageLimit || null,
        usageCount: 0,
        isActive: true,
        endDate: expiresAt ? new Date(expiresAt) : null,
      },
    });
    
    return NextResponse.json(coupon, { status: 201 });
  } catch (error) {
    console.error("Error creating coupon:", error);
    return NextResponse.json(
      { error: "Failed to create coupon" },
      { status: 500 }
    );
  }
}
