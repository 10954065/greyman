import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Paystack integration (card + Mobile Money: MTN MoMo, Telecel Cash,
 * AirtelTigo Money) for Ghana.
 *
 * Nothing here runs until Greyman's merchant credentials are configured via
 * `PAYSTACK_SECRET_KEY`. Without it, `isPaystackConfigured()` is false and the
 * checkout route refuses to start a payment. No transaction is ever simulated.
 */

const PAYSTACK_API = "https://api.paystack.co";
const REQUEST_TIMEOUT_MS = 15_000;

export const PAYMENT_CHANNELS = ["card", "mobile_money"] as const;

export function isPaystackConfigured(): boolean {
  return Boolean(process.env.PAYSTACK_SECRET_KEY);
}

function requireSecretKey(): string {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }
  return key;
}

export interface InitializeTransactionInput {
  email: string;
  /** Minor units (pesewas). */
  amount: number;
  reference: string;
  callbackUrl: string;
  metadata: Record<string, unknown>;
}

export interface InitializeTransactionResult {
  authorizationUrl: string;
  accessCode: string;
  reference: string;
}

interface PaystackInitializeResponse {
  status: boolean;
  message: string;
  data?: { authorization_url: string; access_code: string; reference: string };
}

/** Starts a hosted Paystack checkout and returns the redirect URL. */
export async function initializeTransaction(
  input: InitializeTransactionInput,
): Promise<InitializeTransactionResult> {
  const response = await fetch(`${PAYSTACK_API}/transaction/initialize`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${requireSecretKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: input.email,
      amount: input.amount,
      currency: "GHS",
      reference: input.reference,
      callback_url: input.callbackUrl,
      channels: PAYMENT_CHANNELS,
      metadata: input.metadata,
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    cache: "no-store",
  });

  const payload = (await response.json()) as PaystackInitializeResponse;
  if (!response.ok || !payload.status || !payload.data) {
    throw new Error(`Paystack initialize failed: ${payload.message ?? response.statusText}`);
  }

  return {
    authorizationUrl: payload.data.authorization_url,
    accessCode: payload.data.access_code,
    reference: payload.data.reference,
  };
}

export type TransactionStatus = "success" | "failed" | "abandoned" | "pending" | "unknown";

export interface VerifiedTransaction {
  status: TransactionStatus;
  reference: string;
  /** Minor units. */
  amount: number;
  currency: string;
  channel: string | null;
}

interface PaystackVerifyResponse {
  status: boolean;
  message: string;
  data?: { status: string; reference: string; amount: number; currency: string; channel?: string };
}

const KNOWN_STATUSES: readonly TransactionStatus[] = ["success", "failed", "abandoned", "pending"];

/** Confirms a transaction's outcome directly with Paystack (never trust the redirect alone). */
export async function verifyTransaction(reference: string): Promise<VerifiedTransaction> {
  const response = await fetch(`${PAYSTACK_API}/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${requireSecretKey()}` },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    cache: "no-store",
  });
  const payload = (await response.json()) as PaystackVerifyResponse;
  if (!response.ok || !payload.status || !payload.data) {
    throw new Error(`Paystack verify failed: ${payload.message ?? response.statusText}`);
  }
  const status = KNOWN_STATUSES.find((known) => known === payload.data?.status) ?? "unknown";
  return {
    status,
    reference: payload.data.reference,
    amount: payload.data.amount,
    currency: payload.data.currency,
    channel: payload.data.channel ?? null,
  };
}

/**
 * Verifies the `x-paystack-signature` header: an HMAC-SHA512 of the raw
 * request body keyed with the secret key.
 */
export function verifyWebhookSignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const expected = createHmac("sha512", secret).update(rawBody).digest("hex");
  const expectedBuffer = Buffer.from(expected, "hex");
  const receivedBuffer = Buffer.from(signature, "hex");
  if (expectedBuffer.length !== receivedBuffer.length) return false;
  return timingSafeEqual(expectedBuffer, receivedBuffer);
}
