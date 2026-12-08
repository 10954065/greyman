"use client";

import { Minus, Plus } from "lucide-react";

import { MAX_LINE_QUANTITY } from "@/lib/cart/cart-reducer";

type QuantityStepperProps = {
  value: number;
  onChange: (next: number) => void;
  /** Allow stepping to 0 (removes the line in the bag). */
  allowZero?: boolean;
  label: string;
  size?: "sm" | "md";
};

export function QuantityStepper({ value, onChange, allowZero = false, label, size = "md" }: QuantityStepperProps) {
  const min = allowZero ? 0 : 1;
  const box = size === "sm" ? "size-9" : "size-11";
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-line">
      <button
        type="button"
        className={`${box} inline-flex items-center justify-center transition-colors hover:bg-stone disabled:opacity-30`}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="size-3.5" strokeWidth={1.5} />
      </button>
      <output aria-live="polite" className="w-8 text-center text-label tabular-nums">
        {value}
      </output>
      <button
        type="button"
        className={`${box} inline-flex items-center justify-center transition-colors hover:bg-stone disabled:opacity-30`}
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_LINE_QUANTITY}
        aria-label="Increase quantity"
      >
        <Plus className="size-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
