import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";

// GET /api/cart - Get user's cart
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const cart = await db.cart.findUnique({
      where: { userId: session.user.id },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: { take: 1 },
                inventory: { select: { quantity: true, reservedQty: true } },
              },
            },
          },
        },
      },
    });
    
    if (!cart) {
      return NextResponse.json({
        items: [],
        subtotal: 0,
        itemCount: 0,
      });
    }
    
    const formattedItems = cart.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      name: item.product.name,
      slug: item.product.slug,
      image: item.product.images[0]?.url || null,
      price: Number(item.price),
      quantity: item.quantity,
      attributes: item.product.attributes,
      inStock: item.product.inventory
        ? item.product.inventory.quantity - item.product.inventory.reservedQty > 0
        : false,
      maxQuantity: item.product.inventory
        ? item.product.inventory.quantity - item.product.inventory.reservedQty
        : 0,
    }));
    
    const subtotal = formattedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    
    return NextResponse.json({
      items: formattedItems,
      subtotal,
      itemCount: formattedItems.reduce((sum, item) => sum + item.quantity, 0),
    });
  } catch (error) {
    console.error("Error fetching cart:", error);
    return NextResponse.json(
      { error: "Failed to fetch cart" },
      { status: 500 }
    );
  }
}

// POST /api/cart - Add item to cart
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const body = await request.json();
    const { productId, quantity = 1 } = body;
    
    // Validate product exists and is active
    const product = await db.product.findUnique({
      where: { id: productId, status: "ACTIVE" },
      include: { inventory: true },
    });
    
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    
    // Check stock
    if (product.inventory) {
      const availableStock = product.inventory.quantity - product.inventory.reservedQty;
      if (quantity > availableStock) {
        return NextResponse.json(
          { error: "Insufficient stock" },
          { status: 400 }
        );
      }
    }
    
    // Get or create cart
    let cart = await db.cart.findUnique({ where: { userId: session.user.id } });
    if (!cart) {
      cart = await db.cart.create({ data: { userId: session.user.id } });
    }
    
    // Check if item already in cart
    const existingItem = await db.cartItem.findFirst({
      where: { cartId: cart.id, productId },
    });
    
    const itemPrice = product.salePrice || product.basePrice;
    
    if (existingItem) {
      // Update quantity
      await db.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    } else {
      // Add new item
      await db.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          quantity,
          price: itemPrice,
        },
      });
    }
    
    return NextResponse.json({ message: "Item added to cart" });
  } catch (error) {
    console.error("Error adding to cart:", error);
    return NextResponse.json(
      { error: "Failed to add to cart" },
      { status: 500 }
    );
  }
}

// PUT /api/cart - Update item quantity
export async function PUT(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const body = await request.json();
    const { itemId, quantity } = body;
    
    if (quantity < 1) {
      return NextResponse.json({ error: "Quantity must be at least 1" }, { status: 400 });
    }
    
    // Verify item belongs to user's cart
    const cart = await db.cart.findUnique({ where: { userId: session.user.id } });
    if (!cart) {
      return NextResponse.json({ error: "Cart not found" }, { status: 404 });
    }
    
    const cartItem = await db.cartItem.findFirst({
      where: { id: itemId, cartId: cart.id },
      include: { product: { include: { inventory: true } } },
    });
    
    if (!cartItem) {
      return NextResponse.json({ error: "Item not found in cart" }, { status: 404 });
    }
    
    // Check stock
    if (cartItem.product.inventory) {
      const availableStock =
        cartItem.product.inventory.quantity - cartItem.product.inventory.reservedQty;
      if (quantity > availableStock) {
        return NextResponse.json(
          { error: "Insufficient stock" },
          { status: 400 }
        );
      }
    }
    
    await db.cartItem.update({
      where: { id: itemId },
      data: { quantity },
    });
    
    return NextResponse.json({ message: "Cart updated" });
  } catch (error) {
    console.error("Error updating cart:", error);
    return NextResponse.json(
      { error: "Failed to update cart" },
      { status: 500 }
    );
  }
}

// DELETE /api/cart - Remove item or clear cart
export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const { searchParams } = new URL(request.url);
    const itemId = searchParams.get("itemId");
    const clearAll = searchParams.get("clearAll") === "true";
    
    const cart = await db.cart.findUnique({ where: { userId: session.user.id } });
    if (!cart) {
      return NextResponse.json({ error: "Cart not found" }, { status: 404 });
    }
    
    if (clearAll) {
      await db.cartItem.deleteMany({ where: { cartId: cart.id } });
      return NextResponse.json({ message: "Cart cleared" });
    }
    
    if (itemId) {
      await db.cartItem.delete({
        where: { id: itemId, cartId: cart.id },
      });
      return NextResponse.json({ message: "Item removed from cart" });
    }
    
    return NextResponse.json({ error: "Missing itemId or clearAll parameter" }, { status: 400 });
  } catch (error) {
    console.error("Error removing from cart:", error);
    return NextResponse.json(
      { error: "Failed to remove from cart" },
      { status: 500 }
    );
  }
}
