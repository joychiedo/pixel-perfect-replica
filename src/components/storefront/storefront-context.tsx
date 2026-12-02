"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import { products, type Product } from "@/data/storefront";
import { calculateCartSubtotal, countCartItems } from "@/lib/storefront-utils";

type CartEntry = {
  product: Product;
  quantity: number;
};

type StorefrontContextValue = {
  entries: CartEntry[];
  itemCount: number;
  subtotal: number;
  addToCart: (productId: string) => void;
  changeQuantity: (productId: string, difference: number) => void;
  removeFromCart: (productId: string) => void;
};

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});

  const entries = products.flatMap((product) => {
    const quantity = cart[product.id];
    return quantity ? [{ product, quantity }] : [];
  });

  const addToCart = (productId: string) => {
    const product = products.find((item) => item.id === productId);
    if (!product?.available) return;
    setCart((current) => ({ ...current, [productId]: (current[productId] ?? 0) + 1 }));
  };

  const changeQuantity = (productId: string, difference: number) => {
    setCart((current) => {
      const quantity = (current[productId] ?? 0) + difference;
      if (quantity <= 0) {
        const next = { ...current };
        delete next[productId];
        return next;
      }
      return { ...current, [productId]: quantity };
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((current) => {
      const next = { ...current };
      delete next[productId];
      return next;
    });
  };

  const value: StorefrontContextValue = {
    entries,
    itemCount: countCartItems(cart),
    subtotal: calculateCartSubtotal(entries.map(({ product, quantity }) => ({
      price: product.price,
      quantity,
    }))),
    addToCart,
    changeQuantity,
    removeFromCart,
  };

  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront() {
  const value = useContext(StorefrontContext);
  if (!value) {
    throw new Error("useStorefront must be used within StorefrontProvider");
  }
  return value;
}