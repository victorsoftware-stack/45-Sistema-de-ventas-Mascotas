"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DICT, type Locale } from "@/lib/i18n";

export interface CartEntry {
  key: string;
  itemType: "pet" | "product";
  referenceId: string;
  variantId?: string;
  title: string;
  unitPriceCents: number;
  quantity: number;
  imageUrl: string;
  isBulk?: boolean;
}

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "cashier" | "vet" | "customer";
}

interface AppContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (typeof DICT)[Locale];
  dark: boolean;
  toggleDark: () => void;
  cart: CartEntry[];
  addToCart: (entry: CartEntry) => void;
  removeFromCart: (key: string) => void;
  updateQty: (key: string, qty: number) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  user: AuthUser | null;
  setUser: (u: AuthUser | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");
  const [dark, setDark] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const savedLocale = localStorage.getItem("hv_locale") as Locale | null;
    if (savedLocale === "es" || savedLocale === "en") setLocaleState(savedLocale);

    const savedTheme = localStorage.getItem("hv_theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme ? savedTheme === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);

    try {
      const savedCart = localStorage.getItem("hv_cart");
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWish = localStorage.getItem("hv_wishlist");
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // ignore corrupted storage
    }

    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) setUser(d.user);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("hv_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("hv_wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("hv_locale", l);
  };

  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("hv_theme", next ? "dark" : "light");
      return next;
    });
  };

  const addToCart = (entry: CartEntry) => {
    setCart((prev) => {
      if (entry.itemType === "pet") {
        if (prev.some((i) => i.key === entry.key)) return prev;
        return [...prev, { ...entry, quantity: 1 }];
      }
      const existing = prev.find((i) => i.key === entry.key);
      if (existing) {
        return prev.map((i) =>
          i.key === entry.key
            ? { ...i, quantity: Number((i.quantity + entry.quantity).toFixed(3)) }
            : i
        );
      }
      return [...prev, entry];
    });
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const updateQty = (key: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.key === key && i.itemType === "product" ? { ...i, quantity: qty } : i))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        t: DICT[locale],
        dark,
        toggleDark,
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        wishlist,
        toggleWishlist,
        user,
        setUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
