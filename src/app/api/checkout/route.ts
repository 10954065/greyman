import { NextResponse, type NextRequest } from "next/server";

import { getProducts } from "@/lib/catalog/repository";
import { priceOrder } from "@/lib/checkout/order";
import { checkoutSchema, createReference, fieldErrorsFrom, type CheckoutResponse } from "@/lib/checkout/schema";
import { createRateLimiter } from "@/lib/newsletter";
import { initializeTransaction, isPaystackConfigured } from "@/lib/payments/paystack";

const isAllowed = createRateLimiter(10, 60_000);

function json(body: CheckoutResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function siteOrigin(request: NextRequest): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
}

/**
 * Starts checkout. The bag is re-priced from the catalogue on the server, so
 * the amount charged can never come from the client. Payment is handed to
 * Paystack's hosted page (card or Mobile Money); nothing is charged here.
 */
export async function POST(request: NextRequest) {
  const key = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
  if (!isAllowed(key)) {
    return json({ ok: false, code: "rate_limited", message: "Too many attempts. Please wait a minute." }, 429);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, code: "invalid", fieldErrors: {}, message: "Invalid request." }, 400);
  }

  const parsed = checkoutSchema.safeParse(payload);
  if (!parsed.success) {
    return json(
      { ok: false, code: "invalid", fieldErrors: fieldErrorsFrom(parsed.error), message: "Please check the highlighted fields." },
      400,
    );
  }

  const order = priceOrder(parsed.data.lines, getProducts());
  if (order.rejected.length > 0 || order.lines.length === 0) {
    return json(
      {
        ok: false,
        code: "stale_bag",
        message: "Some pieces in your bag are no longer available in that size or colour. Please review your bag.",
      },
      409,
    );
  }

  if (!isPaystackConfigured()) {
    return json(
      {
        ok: false,
        code: "payments_not_configured",
        message:
          "Your details are valid and your order is priced correctly, but payments are not yet active on this preview. No payment has been taken.",
      },
      503,
    );
  }

  const reference = createReference();
  try {
    const transaction = await initializeTransaction({
      email: parsed.data.email,
      amount: order.subtotal,
      reference,
      callbackUrl: `${siteOrigin(request)}/checkout/complete`,
      metadata: {
        customer: { name: parsed.data.fullName, phone: parsed.data.phone },
        delivery: {
          address: parsed.data.address,
          city: parsed.data.city,
          region: parsed.data.region,
          notes: parsed.data.notes,
        },
        preferred_method: parsed.data.paymentMethod,
        lines: order.lines.map((line) => ({
          product: line.product.slug,
          color: line.colorId,
          size: line.size,
          quantity: line.quantity,
          unit_price: line.unitPrice,
        })),
      },
    });
    return json({ ok: true, authorizationUrl: transaction.authorizationUrl, reference: transaction.reference }, 200);
  } catch (error) {
    console.error("[checkout] initialise failed", error instanceof Error ? error.message : error);
    return json(
      { ok: false, code: "payment_error", message: "We couldn't reach the payment provider. Please try again shortly." },
      502,
    );
  }
}
