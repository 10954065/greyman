import { NextResponse, type NextRequest } from "next/server";

import { createRateLimiter, newsletterSchema, type NewsletterResponse } from "@/lib/newsletter";

const isAllowed = createRateLimiter();
const FORWARD_TIMEOUT_MS = 8_000;

function json(body: NewsletterResponse, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function clientKey(request: NextRequest): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
}

/**
 * Newsletter sign-up.
 *
 * Addresses are forwarded to `NEWSLETTER_WEBHOOK_URL` (e.g. a Mailchimp,
 * Klaviyo or Resend audience endpoint) when it is configured. Without it the
 * address is validated and then discarded, and the response says so: the UI
 * never claims a sign-up was saved when it was not.
 */
export async function POST(request: NextRequest) {
  if (!isAllowed(clientKey(request))) {
    return json({ ok: false, error: "Too many attempts. Please try again in a minute." }, 429);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = newsletterSchema.safeParse(payload);
  if (!parsed.success) {
    const message = parsed.error.issues.find((issue) => issue.path[0] === "email")?.message;
    return json({ ok: false, error: message ?? "Invalid request." }, 400);
  }

  // Honeypot filled: accept silently so bots learn nothing, store nothing.
  if (parsed.data.company) {
    return json({ ok: true, stored: false });
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) {
    return json({ ok: true, stored: false });
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: parsed.data.email, source: "greyman-website" }),
      signal: AbortSignal.timeout(FORWARD_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error("[newsletter] provider responded", response.status);
      return json({ ok: false, error: "We couldn't add you just now. Please try again shortly." }, 502);
    }
    return json({ ok: true, stored: true });
  } catch (error) {
    console.error("[newsletter] forward failed", error instanceof Error ? error.message : error);
    return json({ ok: false, error: "We couldn't add you just now. Please try again shortly." }, 502);
  }
}
