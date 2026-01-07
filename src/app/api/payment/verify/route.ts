import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { paymentConfig } from "@/config/payment.config";

// POST /api/payment/verify - Verify Razorpay payment
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const body = await request.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId,
    } = body;
    
    // Fetch the order
    const order = await db.order.findUnique({
      where: { id: orderId, userId: session.user.id },
    });
    
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    
    // Verify signature
    const razorpayKeySecret = paymentConfig.razorpay.keySecret;
    if (!razorpayKeySecret) {
      return NextResponse.json(
        { error: "Payment verification not configured" },
        { status: 500 }
      );
    }
    
    const generatedSignature = crypto
      .createHmac("sha256", razorpayKeySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");
    
    // Find the payment record
    const payment = await db.payment.findFirst({
      where: { orderId: orderId, gatewayOrderId: razorpay_order_id },
    });
    
    if (generatedSignature !== razorpay_signature) {
      // Payment verification failed
      await db.order.update({
        where: { id: orderId },
        data: { paymentStatus: "FAILED" },
      });
      
      if (payment) {
        await db.payment.update({
          where: { id: payment.id },
          data: { status: "FAILED", errorMessage: "Signature verification failed" },
        });
      }
      
      return NextResponse.json(
        { success: false, error: "Payment verification failed" },
        { status: 400 }
      );
    }
    
    // Payment verified, update order
    await db.order.update({
      where: { id: orderId },
      data: {
        status: "CONFIRMED",
        paymentStatus: "PAID",
      },
    });
    
    // Update payment record
    if (payment) {
      await db.payment.update({
        where: { id: payment.id },
        data: {
          status: "PAID",
          gatewayPaymentId: razorpay_payment_id,
          gatewaySignature: razorpay_signature,
        },
      });
    }
    
    return NextResponse.json({
      success: true,
      message: "Payment verified successfully",
      orderNumber: order.orderNumber,
    });
  } catch (error) {
    console.error("Error verifying payment:", error);
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 }
    );
  }
}
