"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { CartItem, Product } from "../types/product";

interface CartContextValue {
    items: CartItem[];
    totalItems: number;
    subtotal: number;
    addToCart: (product: Product, quantity?: number) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const CART_STORAGE_KEY = "whatbytes_cart_items";
const EMPTY_CART: CartItem[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_CART;

function getSnapshot(): CartItem[] {
    if (typeof window === "undefined") return EMPTY_CART;
    try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);
        if (!raw) {
            cachedRaw = null;
            cachedItems = EMPTY_CART;
            return EMPTY_CART;
        }
        if (raw === cachedRaw) {
            return cachedItems;
        }
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            cachedRaw = raw;
            cachedItems = parsed;
            return cachedItems;
        }
        return EMPTY_CART;
    } catch (err) {
        console.error("Failed to read cart from localStorage:", err);
        return EMPTY_CART;
    }
}

function getServerSnapshot(): CartItem[] {
    return EMPTY_CART;
}

function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
        if (event.key === null || event.key === CART_STORAGE_KEY) {
            cachedRaw = null;
            listener();
        }
    };
    window.addEventListener("storage", onStorage);
    return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
    };
}

function writeCart(nextItems: CartItem[]) {
    if (typeof window === "undefined") return;
    try {
        const raw = JSON.stringify(nextItems);
        window.localStorage.setItem(CART_STORAGE_KEY, raw);
        cachedRaw = raw;
        cachedItems = nextItems;
    } catch (err) {
        console.error("Failed to persist cart to localStorage:", err);
    }
    listeners.forEach((listener) => listener());
}

export function CartProvider({ children }: { children: React.ReactNode }) {
    const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const addToCart = (product: Product, quantity = 1) => {
        const current = getSnapshot();
        const existing = current.find((i) => i.product.id === product.id);
        const nextItems = existing
            ? current.map((i) =>
                  i.product.id === product.id
                      ? { ...i, quantity: i.quantity + quantity }
                      : i
              )
            : [...current, { product, quantity }];
        writeCart(nextItems);
    };

    const removeFromCart = (productId: string) => {
        const current = getSnapshot();
        writeCart(current.filter((i) => i.product.id !== productId));
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        const current = getSnapshot();
        writeCart(
            current.map((i) =>
                i.product.id === productId ? { ...i, quantity } : i
            )
        );
    };

    const clearCart = () => writeCart([]);

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                items,
                totalItems,
                subtotal,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return ctx;
}
