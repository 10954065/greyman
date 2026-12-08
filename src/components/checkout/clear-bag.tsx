"use client";

import { useEffect } from "react";

import { useCart } from "@/lib/cart/cart-context";

/** Empties the bag once a payment has been verified as successful. */
export function ClearBag() {
  const { clear, isHydrated } = useCart();
  useEffect(() => {
    if (isHydrated) clear();
  }, [clear, isHydrated]);
  return null;
}
