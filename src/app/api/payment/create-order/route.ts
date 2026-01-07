import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { paymentConfig } from "@/config/payment.config";

// POST /api/payment/create-order - Create Razorpay order
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const body = await request.json();
    const { orderId } = body;
    
    // Fetch the order
    const order = await db.order.findUnique({
      where: { id: orderId, userId: session.user.id },
    });
    
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    
    if (order.paymentStatus !== "PENDING") {
      return NextResponse.json(
        { error: "Payment already processed for this order" },
        { status: 400 }
      );
    }
    
    // Check if Razorpay is enabled
    if (!paymentConfig.razorpay.enabled) {
      return NextResponse.json(
        { error: "Razorpay is not configured" },
        { status: 500 }
      );
    }
    
    const razorpayKeyId = paymentConfig.razorpay.keyId;
    const razorpayKeySecret = paymentConfig.razorpay.keySecret;
    
    if (!razorpayKeyId || !razorpayKeySecret) {
      return NextResponse.json(
        { error: "Razorpay credentials not configured" },
        { status: 500 }
      );
    }
    
    const orderTotal = Number(order.total);
    
    // Create Razorpay order
    const razorpayOrder = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString("base64")}`,
      },
      body: JSON.stringify({
        amount: Math.round(orderTotal * 100), // Razorpay expects paise
        currency: "INR",
        receipt: order.orderNumber,
        notes: {
          orderId: order.id,
          userId: session.user.id,
        },
      }),
    });
    
    if (!razorpayOrder.ok) {
      const errorData = await razorpayOrder.json();
      console.error("Razorpay error:", errorData);
      return NextResponse.json(
        { error: "Failed to create Razorpay order" },
        { status: 500 }
      );
    }
    
    const razorpayOrderData = await razorpayOrder.json();
    
    // Create payment record
    await db.payment.create({
      data: {
        orderId: order.id,
        gateway: "razorpay",
        gatewayOrderId: razorpayOrderData.id,
        amount: orderTotal,
        currency: "INR",
        status: "PENDING",
      },
    });
    
    return NextResponse.json({
      razorpayOrderId: razorpayOrderData.id,
      amount: razorpayOrderData.amount,
      currency: razorpayOrderData.currency,
      keyId: razorpayKeyId,
      orderNumber: order.orderNumber,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    return NextResponse.json(
      { error: "Failed to create payment order" },
      { status: 500 }
    );
  }
}
