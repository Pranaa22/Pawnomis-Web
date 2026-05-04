"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import type { Product } from "@/types/product";

export type CartSize = "S" | "M" | "L" | "XL" | "XXL";

export type CartItem = {
  key: string; // productId + size
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string | null;
  size: CartSize;
  qty: number;
};

type CartState = {
  items: CartItem[];
};

type Action =
  | { type: "HYDRATE"; payload: CartState }
  | { type: "ADD"; payload: { product: Product; size: CartSize; qty: number } }
  | { type: "REMOVE"; payload: { key: string } }
  | { type: "SET_QTY"; payload: { key: string; qty: number } }
  | { type: "CLEAR" };

const STORAGE_KEY = "pawnomis_cart_v1";

function clampQty(qty: number) {
  if (!Number.isFinite(qty)) return 1;
  return Math.max(1, Math.min(99, Math.floor(qty)));
}

function makeKey(productId: string, size: string) {
  return `${productId}__${size}`;
}

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;

    case "ADD": {
      const { product, size, qty } = action.payload;
      const key = makeKey(product.id, size);
      const existing = state.items.find((it) => it.key === key);
      const nextQty = clampQty((existing?.qty ?? 0) + qty);

      const image = product.images?.[0] ?? null;

      if (existing) {
        return {
          items: state.items.map((it) =>
            it.key === key ? { ...it, qty: nextQty } : it
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image,
            size,
            qty: clampQty(qty),
          },
        ],
      };
    }

    case "REMOVE":
      return {
        items: state.items.filter((it) => it.key !== action.payload.key),
      };

    case "SET_QTY":
      return {
        items: state.items.map((it) =>
          it.key === action.payload.key
            ? { ...it, qty: clampQty(action.payload.qty) }
            : it
        ),
      };

    case "CLEAR":
      return { items: [] };

    default:
      return state;
  }
}

type CartAPI = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (product: Product, size: CartSize, qty: number) => void;
  removeItem: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartAPI | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  // hydrate
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as CartState;
      if (parsed && Array.isArray(parsed.items)) {
        dispatch({ type: "HYDRATE", payload: parsed });
      }
    } catch {
      // ignore
    }
  }, []);

  // persist
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const api = useMemo<CartAPI>(() => {
    const subtotal = state.items.reduce(
      (acc, it) => acc + it.price * it.qty,
      0
    );
    const count = state.items.reduce((acc, it) => acc + it.qty, 0);

    return {
      items: state.items,
      count,
      subtotal,
      addItem: (product, size, qty) =>
        dispatch({ type: "ADD", payload: { product, size, qty } }),
      removeItem: (key) => dispatch({ type: "REMOVE", payload: { key } }),
      setQty: (key, qty) =>
        dispatch({ type: "SET_QTY", payload: { key, qty } }),
      clear: () => dispatch({ type: "CLEAR" }),
    };
  }, [state.items]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
