"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { toast } from "sonner";

export interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  description: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: "Paid" | "Processing";
  items: CartItem[];
  total: number;
}

interface StoreContextType {
  cart: CartItem[];
  orders: Order[];
  user: { name: string; email: string } | null;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: () => string;
  login: (email: string, name?: string) => void;
  logout: () => void;
  cartCount: number;
  cartTotal: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-20250128",
      date: "2025-01-28",
      status: "Paid",
      items: [
        {
          product: {
            id: "1",
            title: "Minimal Desk Lamp",
            price: 79.99,
            image: "/vercel.svg",
            category: "Lighting",
            rating: 4.5,
            description: "",
            stock: 10,
          },
          quantity: 1,
        },
      ],
      total: 87.99,
    },
    {
      id: "ORD-20250115",
      date: "2025-01-15",
      status: "Processing",
      items: [
        {
          product: {
            id: "3",
            title: "Ceramic Planter Set",
            price: 34.99,
            image: "/vercel.svg",
            category: "Decor",
            rating: 4.8,
            description: "",
            stock: 25,
          },
          quantity: 2,
        },
      ],
      total: 76.98,
    },
  ]);
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null,
  );

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { product, quantity }];
    });
    toast.success(`${product.title} added to cart`);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item,
      ),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const placeOrder = useCallback(() => {
    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;
    const subtotal = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
    const tax = subtotal * 0.1;
    const newOrder: Order = {
      id: orderId,
      date: new Date().toISOString().split("T")[0],
      status: "Paid",
      items: [...cart],
      total: subtotal + tax,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    toast.success("Order placed successfully!");
    return orderId;
  }, [cart]);

  const login = useCallback((email: string, name?: string) => {
    setUser({ name: name || email.split("@")[0], email });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        orders,
        user,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        placeOrder,
        login,
        logout,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
