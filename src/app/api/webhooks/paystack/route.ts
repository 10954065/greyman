import { NextResponse, type NextRequest } from "next/server";

import { verifyWebhookSignature } from "@/lib/payments/paystack";

interface PaystackEvent {
  event: string;
  data?: { reference?: string; status?: string; amount?: number; currency?: string };
}

/**
 * Paystack webhook. The signature is verified against the raw body before
 * anything is trusted. Fulfilment (recording the order, notifying the atelier)
 * belongs here once an order store is connected; today, verified events are
 * acknowledged and logged without personal data.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({ ok: false, error: "Payments are not configured." }, { status: 503 });
  }

  const rawBody = await request.text();
  if (!verifyWebhookSignature(rawBody, request.headers.get("x-paystack-signature"), secret)) {
    return NextResponse.json({ ok: false, error: "Invalid signature." }, { status: 401 });
  }

  let event: PaystackEvent;
  try {
    event = JSON.parse(rawBody) as PaystackEvent;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  if (event.event === "charge.success") {
    // Launch task: persist the order and trigger fulfilment, idempotently by reference.
    console.info("[paystack] charge.success", event.data?.reference, event.data?.amount, event.data?.currency);
  }

  return NextResponse.json({ ok: true });
}
