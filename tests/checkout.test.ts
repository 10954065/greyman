import { createHmac } from "node:crypto";

import { afterEach, describe, expect, it, vi } from "vitest";

import { priceOrder } from "@/lib/checkout/order";
import { getProducts } from "@/lib/catalog/repository";
import { formatMoney } from "@/lib/money";
import {
  initializeTransaction,
  isPaystackConfigured,
  verifyWebhookSignature,
} from "@/lib/payments/paystack";

const catalog = getProducts();

describe("priceOrder", () => {
  it("prices valid lines from the catalogue, not from the client", () => {
    const order = priceOrder(
      [
        { productSlug: "aura-slide", colorId: "cognac", size: "42", quantity: 2 },
        { productSlug: "signature-script-tee", colorId: "black", size: "M", quantity: 1 },
      ],
      catalog,
    );
    expect(order.rejected).toEqual([]);
    expect(order.lines).toHaveLength(2);
    expect(order.lines[0].unitPrice).toBe(145_000);
    expect(order.lines[0].colorName).toBe("Cognac");
    expect(order.subtotal).toBe(145_000 * 2 + 55_000);
  });

  it("rejects unknown products, colours, sold-out sizes and bad quantities", () => {
    const bad = [
      { productSlug: "ghost", colorId: "cognac", size: "42", quantity: 1 },
      { productSlug: "aura-slide", colorId: "violet", size: "42", quantity: 1 },
      { productSlug: "aura-slide", colorId: "cognac", size: "46", quantity: 1 },
      { productSlug: "aura-slide", colorId: "cognac", size: "99", quantity: 1 },
      { productSlug: "aura-slide", colorId: "cognac", size: "42", quantity: 0 },
      { productSlug: "aura-slide", colorId: "cognac", size: "42", quantity: 1.5 },
    ];
    const order = priceOrder(bad, catalog);
    expect(order.lines).toEqual([]);
    expect(order.rejected).toHaveLength(bad.length);
    expect(order.subtotal).toBe(0);
  });
});

describe("formatMoney", () => {
  it("formats pesewas as Ghana cedis", () => {
    const formatted = formatMoney(145_000);
    expect(formatted).toContain("1,450");
    expect(formatted).toMatch(/GH₵|GHS/);
  });
});

describe("verifyWebhookSignature", () => {
  const secret = "sk_test_example";
  const body = JSON.stringify({ event: "charge.success", data: { reference: "GM-1" } });
  const valid = createHmac("sha512", secret).update(body).digest("hex");

  it("accepts a correct HMAC-SHA512 signature", () => {
    expect(verifyWebhookSignature(body, valid, secret)).toBe(true);
  });

  it("rejects missing, malformed or tampered signatures", () => {
    expect(verifyWebhookSignature(body, null, secret)).toBe(false);
    expect(verifyWebhookSignature(body, "abc", secret)).toBe(false);
    expect(verifyWebhookSignature(`${body} `, valid, secret)).toBe(false);
    expect(verifyWebhookSignature(body, valid, "another-secret")).toBe(false);
  });
});

describe("Paystack initialise", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("reports unconfigured and refuses to call out without a secret key", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "");
    expect(isPaystackConfigured()).toBe(false);
    await expect(
      initializeTransaction({ email: "a@b.co", amount: 100, reference: "r", callbackUrl: "https://x", metadata: {} }),
    ).rejects.toThrow("PAYSTACK_SECRET_KEY is not configured");
  });

  it("sends GHS, card and mobile money channels, and maps the response", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_test_example");
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          status: true,
          message: "ok",
          data: { authorization_url: "https://checkout.paystack.com/x", access_code: "ac", reference: "GM-1" },
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await initializeTransaction({
      email: "a@b.co",
      amount: 145_000,
      reference: "GM-1",
      callbackUrl: "https://greyman.example/checkout/complete",
      metadata: {},
    });

    expect(isPaystackConfigured()).toBe(true);
    expect(result).toEqual({ authorizationUrl: "https://checkout.paystack.com/x", accessCode: "ac", reference: "GM-1" });
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const sent = JSON.parse(String(init.body)) as Record<string, unknown>;
    expect(sent.currency).toBe("GHS");
    expect(sent.amount).toBe(145_000);
    expect(sent.channels).toEqual(["card", "mobile_money"]);
  });

  it("throws on a failed Paystack response", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_test_example");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: false, message: "Invalid key" }), { status: 401 })),
    );
    await expect(
      initializeTransaction({ email: "a@b.co", amount: 100, reference: "r", callbackUrl: "https://x", metadata: {} }),
    ).rejects.toThrow("Invalid key");
  });
});
