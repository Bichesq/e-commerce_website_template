import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";

// GET /api/orders - List orders
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const status = searchParams.get("status");
    const paymentStatus = searchParams.get("paymentStatus");
    
    // Build where clause
    const where: Record<string, unknown> = {};
    
    // Admin can see all orders, users can only see their own
    const isAdmin = session.user.role === "ADMIN" || session.user.role === "SUPER_ADMIN";
    if (!isAdmin) {
      where.userId = session.user.id;
    }
    
    if (status) {
      where.status = status;
    }
    
    if (paymentStatus) {
      where.paymentStatus = paymentStatus;
    }
    
    const [orders, total] = await Promise.all([
      db.order.findMany({
        where,
        include: {
          user: { select: { id: true, name: true, email: true } },
          items: {
            include: {
              product: { select: { id: true, name: true, slug: true } },
            },
          },
          address: true,
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.order.count({ where }),
    ]);
    
    const formattedOrders = orders.map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      user: order.user,
      status: order.status,
      paymentStatus: order.paymentStatus,
      subtotal: Number(order.subtotal),
      shippingCost: Number(order.shippingCost),
      discount: Number(order.discount),
      total: Number(order.total),
      itemCount: order.items.length,
      items: order.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        productName: item.product.name,
        productSlug: item.product.slug,
        quantity: item.quantity,
        price: Number(item.price),
        total: Number(item.total),
      })),
      address: order.address,
      createdAt: order.createdAt,
    }));
    
    return NextResponse.json({
      orders: formattedOrders,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

// POST /api/orders - Create new order
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const body = await request.json();
    const {
      items,
      addressId,
      couponCode,
    } = body;
    
    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Order must have items" }, { status: 400 });
    }
    
    // Validate and fetch products
    const productIds = items.map((item: { productId: string }) => item.productId);
    const products = await db.product.findMany({
      where: { id: { in: productIds }, status: "ACTIVE" },
      include: { inventory: true },
    });
    
    if (products.length !== productIds.length) {
      return NextResponse.json(
        { error: "Some products are not available" },
        { status: 400 }
      );
    }
    
    // Check stock availability
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product?.inventory) continue;
      const availableStock = product.inventory.quantity - product.inventory.reservedQty;
      if (item.quantity > availableStock) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name}` },
          { status: 400 }
        );
      }
    }
    
    // Calculate totals
    let subtotal = 0;
    const orderItems = items.map((item: { productId: string; quantity: number }) => {
      const product = products.find((p) => p.id === item.productId)!;
      const price = product.salePrice || product.basePrice;
      const itemTotal = Number(price) * item.quantity;
      subtotal += itemTotal;
      return {
        productId: item.productId,
        name: product.name,
        quantity: item.quantity,
        price: price,
        total: itemTotal,
        attributes: product.attributes,
      };
    });
    
    // Calculate shipping
    const shippingCost = subtotal >= 10000 ? 0 : 150;
    
    // Apply coupon discount
    let discount = 0;
    let appliedCouponId: string | null = null;
    let appliedCouponCode: string | null = null;
    
    if (couponCode) {
      const coupon = await db.coupon.findUnique({
        where: { code: couponCode.toUpperCase() },
      });
      
      if (coupon && coupon.isActive) {
        const minOrderVal = coupon.minOrderValue ? Number(coupon.minOrderValue) : 0;
        if (minOrderVal > 0 && subtotal < minOrderVal) {
          return NextResponse.json(
            { error: `Minimum order value of ₹${minOrderVal} required for this coupon` },
            { status: 400 }
          );
        }
        
        const couponValue = Number(coupon.value);
        if (coupon.type === "PERCENTAGE") {
          discount = Math.round(subtotal * (couponValue / 100));
          const maxDisc = coupon.maxDiscount ? Number(coupon.maxDiscount) : 0;
          if (maxDisc > 0 && discount > maxDisc) {
            discount = maxDisc;
          }
        } else if (coupon.type === "FIXED") {
          discount = couponValue;
        }
        
        appliedCouponId = coupon.id;
        appliedCouponCode = coupon.code;
      }
    }
    
    const total = subtotal + shippingCost - discount;
    
    // Generate order number
    const orderNumber = `ORD-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`;
    
    // Create order
    const order = await db.order.create({
      data: {
        orderNumber,
        userId: session.user.id,
        addressId,
        status: "PENDING",
        paymentStatus: "PENDING",
        subtotal,
        shippingCost,
        discount,
        total,
        couponId: appliedCouponId,
        couponCode: appliedCouponCode,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: { include: { product: true } },
        address: true,
      },
    });
    
    // Reserve inventory
    for (const item of items) {
      await db.inventory.update({
        where: { productId: item.productId },
        data: { reservedQty: { increment: item.quantity } },
      });
    }
    
    // Increment coupon usage if used
    if (appliedCouponId) {
      await db.coupon.update({
        where: { id: appliedCouponId },
        data: { usageCount: { increment: 1 } },
      });
    }
    
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
