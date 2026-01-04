import React, { createContext, useContext, useMemo, useState, useEffect } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "my_cart_v1";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
    }
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((prev) => {
      const found = prev.find((x) => x.id === item.id);
      if (found) {
        return prev.map((x) =>
          x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeOneFromCart = (id) => {
    setCartItems((prev) => {
      const found = prev.find((x) => x.id === id);
      if (!found) return prev;

      if (found.quantity <= 1) {
        return prev.filter((x) => x.id !== id);
      }
      return prev.map((x) =>
        x.id === id ? { ...x, quantity: x.quantity - 1 } : x
      );
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((x) => x.id !== id));
  };

  const value = useMemo(
    () => ({ cartItems, addToCart, removeOneFromCart, removeFromCart }),
    [cartItems]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside a <CartProvider>.");
  return ctx;
}
