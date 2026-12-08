import { z } from "zod";

import { MAX_LINE_QUANTITY } from "@/lib/cart/cart-reducer";

export const GHANA_REGIONS = [
  "Ahafo",
  "Ashanti",
  "Bono",
  "Bono East",
  "Central",
  "Eastern",
  "Greater Accra",
  "North East",
  "Northern",
  "Oti",
  "Savannah",
  "Upper East",
  "Upper West",
  "Volta",
  "Western",
  "Western North",
] as const;

export const PAYMENT_METHODS = [
  { id: "card", label: "Card", description: "Visa, Mastercard and Verve via Paystack" },
  { id: "mobile_money", label: "Mobile Money", description: "MTN MoMo, Telecel Cash, AirtelTigo Money" },
] as const;

/** Accepts 024 123 4567, 0241234567 or +233 24 123 4567. */
const GHANA_PHONE = /^(?:\+233|0)\d{9}$/;

const lineSchema = z.object({
  productSlug: z.string().min(1).max(80),
  colorId: z.string().min(1).max(40),
  size: z.string().min(1).max(10),
  quantity: z.number().int().min(1).max(MAX_LINE_QUANTITY),
});

export const checkoutSchema = z.object({
  email: z.string().trim().max(254).pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .transform((value) => value.replace(/[\s-]/g, ""))
    .pipe(z.string().regex(GHANA_PHONE, "Please enter a Ghana number, e.g. 024 123 4567.")),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  address: z.string().trim().min(4, "Please enter a delivery address.").max(240),
  city: z.string().trim().min(2, "Please enter your town or city.").max(80),
  region: z.enum(GHANA_REGIONS, "Please choose a region."),
  notes: z.string().trim().max(500).optional().default(""),
  paymentMethod: z.enum(["card", "mobile_money"], "Please choose a payment method."),
  lines: z.array(lineSchema).min(1, "Your bag is empty.").max(50),
});

export type CheckoutInput = z.input<typeof checkoutSchema>;
export type CheckoutData = z.output<typeof checkoutSchema>;
export type CheckoutField = Exclude<keyof CheckoutData, "lines">;

export type CheckoutResponse =
  | { ok: true; authorizationUrl: string; reference: string }
  | { ok: false; code: "invalid"; fieldErrors: Partial<Record<CheckoutField, string>>; message: string }
  | { ok: false; code: "stale_bag" | "payments_not_configured" | "payment_error" | "rate_limited"; message: string };

/** First error message per field, for inline display. */
export function fieldErrorsFrom(error: z.ZodError): Partial<Record<CheckoutField, string>> {
  const errors: Partial<Record<CheckoutField, string>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && field !== "lines" && !(field in errors)) {
      errors[field as CheckoutField] = issue.message;
    }
  }
  return errors;
}

/** Unique, human-readable payment reference. */
export function createReference(now: number = Date.now(), random: () => number = Math.random): string {
  const suffix = Math.floor(random() * 36 ** 6)
    .toString(36)
    .toUpperCase()
    .padStart(6, "0");
  return `GM-${now.toString(36).toUpperCase()}-${suffix}`;
}
