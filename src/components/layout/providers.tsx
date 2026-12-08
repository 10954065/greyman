"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

import { CartProvider } from "@/lib/cart/cart-context";

import { BagDrawer } from "./bag-drawer";

export function Providers({ children }: { children: ReactNode }) {
  return (
    // "user" honours prefers-reduced-motion for every motion component.
    <MotionConfig reducedMotion="user">
      <CartProvider>
        {children}
        <BagDrawer />
      </CartProvider>
    </MotionConfig>
  );
}
