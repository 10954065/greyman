"use client";

import { createContext, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";

import { getProducts } from "@/lib/catalog/repository";
import { priceOrder, type PricedOrder } from "@/lib/checkout/order";

import { cartItemCount, lineKey, type CartLine } from "./cart-reducer";
import { dispatchCart, getCartSnapshot, getServerCartSnapshot, subscribeCart } from "./cart-store";

interface CartContextValue {
  lines: CartLine[];
  order: PricedOrder;
  count: number;
  /** False during SSR and the first client render, true once storage is read. */
  isHydrated: boolean;
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (line: CartLine) => void;
  setQuantity: (line: CartLine, quantity: number) => void;
  removeItem: (line: CartLine) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const noopSubscribe = () => () => {};

export function CartProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribeCart, getCartSnapshot, getServerCartSnapshot);
  const isHydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo<CartContextValue>(
    () => ({
      lines: state.lines,
      order: priceOrder(state.lines, getProducts()),
      count: cartItemCount(state),
      isHydrated,
      isOpen,
      openBag: () => setIsOpen(true),
      closeBag: () => setIsOpen(false),
      addItem: (line) => {
        dispatchCart({ type: "add", line });
        setIsOpen(true);
      },
      setQuantity: (line, quantity) => dispatchCart({ type: "setQuantity", key: lineKey(line), quantity }),
      removeItem: (line) => dispatchCart({ type: "remove", key: lineKey(line) }),
      clear: () => dispatchCart({ type: "clear" }),
    }),
    [state, isHydrated, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return context;
}
