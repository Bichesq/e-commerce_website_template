"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Tag, X } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { formatPrice } from "@/lib/currency";

// Mock cart data
const initialCartItems = [
  {
    id: "1",
    productId: "1",
    name: "Classic Gold Wedding Ring",
    slug: "classic-gold-wedding-ring",
    image: null,
    price: 45000,
    quantity: 1,
    attributes: { gold_purity: "22K", weight: 8.5 },
  },
  {
    id: "2",
    productId: "2",
    name: "Diamond Solitaire Ring",
    slug: "diamond-solitaire-ring",
    image: null,
    price: 112500,
    quantity: 1,
    attributes: { gold_purity: "18K", weight: 5.2 },
  },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState("");

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const applyCoupon = () => {
    setCouponError("");
    if (couponCode.toUpperCase() === "WELCOME10") {
      setAppliedCoupon({ code: "WELCOME10", discount: 10 });
      setCouponCode("");
    } else if (couponCode.toUpperCase() === "FLAT500") {
      setAppliedCoupon({ code: "FLAT500", discount: 500 });
      setCouponCode("");
    } else {
      setCouponError("Invalid coupon code");
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingThreshold = 10000;
  const shippingCost = subtotal >= shippingThreshold ? 0 : 150;
  
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.code === "WELCOME10") {
      discount = Math.round(subtotal * 0.1);
    } else {
      discount = appliedCoupon.discount;
    }
  }
  
  const total = subtotal + shippingCost - discount;

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
            <ShoppingBag className="h-12 w-12 text-gray-400" />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
            Your cart is empty
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Looks like you haven&apos;t added anything to your cart yet.
          </p>
          <Link href="/products">
            <Button variant="gold" size="lg" className="mt-6">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-500">
        <Link href="/" className="hover:text-amber-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-white">Shopping Cart</span>
      </nav>

      <h1 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        Shopping Cart ({cartItems.length} items)
      </h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-900">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 sm:p-6">
                {/* Image */}
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 sm:h-32 sm:w-32">
                  {item.image ? (
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-4xl">💎</span>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between">
                    <div>
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-semibold text-gray-900 hover:text-amber-600 dark:text-white"
                      >
                        {item.name}
                      </Link>
                      <div className="mt-1 flex flex-wrap gap-2">
                        <span className="rounded bg-amber-50 px-1.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                          {String(item.attributes.gold_purity)}
                        </span>
                        <span className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                          {item.attributes.weight}g
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    {/* Quantity */}
                    <div className="flex items-center rounded-lg border border-gray-300 dark:border-gray-700">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Price */}
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Continue Shopping */}
          <Link
            href="/products"
            className="mt-4 inline-flex items-center text-sm font-medium text-amber-600 hover:text-amber-700"
          >
            <ArrowRight className="mr-1 h-4 w-4 rotate-180" />
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div>
          <div className="sticky top-24 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Order Summary
            </h2>

            {/* Coupon */}
            <div className="mt-6">
              {appliedCoupon ? (
                <div className="flex items-center justify-between rounded-lg bg-green-50 px-3 py-2 dark:bg-green-900/20">
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-700 dark:text-green-400">
                      {appliedCoupon.code}
                    </span>
                  </div>
                  <button onClick={removeCoupon} className="text-green-600 hover:text-green-700">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    error={couponError}
                  />
                  <Button variant="outline" onClick={applyCoupon}>
                    Apply
                  </Button>
                </div>
              )}
            </div>

            {/* Breakdown */}
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {shippingCost === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    formatPrice(shippingCost)
                  )}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-3 dark:border-gray-700">
                <div className="flex justify-between text-base font-semibold">
                  <span className="text-gray-900 dark:text-white">Total</span>
                  <span className="text-gray-900 dark:text-white">{formatPrice(total)}</span>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Inclusive of all taxes
                </p>
              </div>
            </div>

            {/* Shipping Notice */}
            {shippingCost > 0 && (
              <p className="mt-4 text-xs text-gray-500">
                Add {formatPrice(shippingThreshold - subtotal)} more to get free shipping!
              </p>
            )}

            {/* Checkout Button */}
            <Link href="/checkout">
              <Button variant="gold" size="lg" className="mt-6 w-full">
                Proceed to Checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>

            {/* Payment Methods */}
            <div className="mt-6 flex items-center justify-center gap-2">
              <span className="text-xs text-gray-500">We accept:</span>
              <div className="flex gap-1">
                {["💳", "🏦", "📱"].map((icon, i) => (
                  <span key={i} className="text-lg">{icon}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
