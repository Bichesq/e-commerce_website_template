"use client";

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import type { CartItemData, CartSummary } from "@/types/order";

interface CartContextType {
  items: CartItemData[];
  isLoading: boolean;
  isOpen: boolean;
  itemCount: number;
  subtotal: number;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
  couponCode: string | null;
  discount: number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: React.ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItemData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);

  // Load cart on mount
  useEffect(() => {
    async function loadCart() {
      try {
        setIsLoading(true);
        const response = await fetch("/api/cart");
        if (response.ok) {
          const data: CartSummary = await response.json();
          setItems(data.items);
          setCouponCode(data.couponCode);
          setDiscount(data.discount);
        }
      } catch (error) {
        console.error("Failed to load cart:", error);
        // Fall back to localStorage for unauthenticated users
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
          try {
            setItems(JSON.parse(savedCart));
          } catch {
            // Invalid cart data
          }
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadCart();
  }, []);

  // Persist cart to localStorage as backup
  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem("cart", JSON.stringify(items));
    }
  }, [items]);

  const itemCount = useMemo(() => 
    items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(() => 
    items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const total = useMemo(() => 
    Math.max(0, subtotal - discount),
    [subtotal, discount]
  );

  const addItem = useCallback(async (productId: string, quantity: number = 1) => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/cart/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });

      if (response.ok) {
        const updatedCart: CartSummary = await response.json();
        setItems(updatedCart.items);
      } else {
        throw new Error("Failed to add item");
      }
    } catch (error) {
      console.error("Failed to add item to cart:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const removeItem = useCallback(async (productId: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/cart/items?productId=${productId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        const updatedCart: CartSummary = await response.json();
        setItems(updatedCart.items);
      } else {
        throw new Error("Failed to remove item");
      }
    } catch (error) {
      console.error("Failed to remove item from cart:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateQuantity = useCallback(async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      return removeItem(productId);
    }

    try {
      setIsLoading(true);
      const response = await fetch("/api/cart/items", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });

      if (response.ok) {
        const updatedCart: CartSummary = await response.json();
        setItems(updatedCart.items);
      } else {
        throw new Error("Failed to update quantity");
      }
    } catch (error) {
      console.error("Failed to update quantity:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [removeItem]);

  const clearCart = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/cart", {
        method: "DELETE",
      });

      if (response.ok) {
        setItems([]);
        setCouponCode(null);
        setDiscount(0);
        localStorage.removeItem("cart");
      }
    } catch (error) {
      console.error("Failed to clear cart:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const applyCoupon = useCallback(async (code: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal }),
      });

      if (response.ok) {
        const data = await response.json();
        setCouponCode(code);
        setDiscount(data.discount);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to apply coupon:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [subtotal]);

  const removeCoupon = useCallback(() => {
    setCouponCode(null);
    setDiscount(0);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  return (
    <CartContext.Provider
      value={{
        items,
        isLoading,
        isOpen,
        itemCount,
        subtotal,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        openCart,
        closeCart,
        toggleCart,
        applyCoupon,
        removeCoupon,
        couponCode,
        discount,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
