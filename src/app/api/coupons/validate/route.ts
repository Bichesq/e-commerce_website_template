import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";

// POST /api/coupons/validate - Validate and preview coupon
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const body = await request.json();
    const { code, orderTotal } = body;
    
    if (!code) {
      return NextResponse.json({ error: "Coupon code required" }, { status: 400 });
    }
    
    const coupon = await db.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });
    
    if (!coupon) {
      return NextResponse.json(
        { valid: false, error: "Invalid coupon code" },
        { status: 200 }
      );
    }
    
    // Check if active
    if (!coupon.isActive) {
      return NextResponse.json(
        { valid: false, error: "This coupon is no longer active" },
        { status: 200 }
      );
    }
    
    // Check expiry
    if (coupon.endDate && new Date(coupon.endDate) < new Date()) {
      return NextResponse.json(
        { valid: false, error: "This coupon has expired" },
        { status: 200 }
      );
    }
    
    // Check usage limit
    if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
      return NextResponse.json(
        { valid: false, error: "This coupon has reached its usage limit" },
        { status: 200 }
      );
    }
    
    // Check minimum order value
    const minOrderVal = coupon.minOrderValue ? Number(coupon.minOrderValue) : 0;
    if (minOrderVal > 0 && orderTotal < minOrderVal) {
      return NextResponse.json({
        valid: false,
        error: `Minimum order value of ₹${minOrderVal.toLocaleString()} required`,
      });
    }
    
    // Calculate discount
    let discount = 0;
    const couponValue = Number(coupon.value);
    if (coupon.type === "PERCENTAGE") {
      discount = Math.round(orderTotal * (couponValue / 100));
      const maxDisc = coupon.maxDiscount ? Number(coupon.maxDiscount) : 0;
      if (maxDisc > 0 && discount > maxDisc) {
        discount = maxDisc;
      }
    } else if (coupon.type === "FIXED") {
      discount = couponValue;
    }
    // FREE_SHIPPING type would be handled during checkout
    
    return NextResponse.json({
      valid: true,
      coupon: {
        code: coupon.code,
        type: coupon.type,
        value: coupon.value,
        description: coupon.description,
      },
      discount,
      newTotal: orderTotal - discount,
    });
  } catch (error) {
    console.error("Error validating coupon:", error);
    return NextResponse.json(
      { error: "Failed to validate coupon" },
      { status: 500 }
    );
  }
}
