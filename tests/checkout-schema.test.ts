import { afterEach, describe, expect, it, vi } from "vitest";

import { checkoutSchema, createReference, fieldErrorsFrom } from "@/lib/checkout/schema";
import { verifyTransaction } from "@/lib/payments/paystack";

const valid = {
  email: "ama@example.com",
  phone: "024 123 4567",
  fullName: "Ama Mensah",
  address: "12 Oxford Street, Osu",
  city: "Accra",
  region: "Greater Accra",
  paymentMethod: "mobile_money",
  lines: [{ productSlug: "aura-slide", colorId: "cognac", size: "42", quantity: 1 }],
};

describe("checkoutSchema", () => {
  it("accepts a complete order and normalises the phone number", () => {
    const parsed = checkoutSchema.parse(valid);
    expect(parsed.phone).toBe("0241234567");
    expect(parsed.notes).toBe("");
  });

  it("accepts the +233 international format", () => {
    expect(checkoutSchema.parse({ ...valid, phone: "+233 24 123 4567" }).phone).toBe("+233241234567");
  });

  it("reports one clear message per invalid field", () => {
    const result = checkoutSchema.safeParse({
      ...valid,
      email: "nope",
      phone: "12345",
      fullName: "",
      region: "Atlantis",
      paymentMethod: "cash",
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    const errors = fieldErrorsFrom(result.error);
    expect(errors.email).toBe("Please enter a valid email address.");
    expect(errors.phone).toContain("Ghana number");
    expect(errors.fullName).toBe("Please enter your full name.");
    expect(errors.region).toBe("Please choose a region.");
    expect(errors.paymentMethod).toBe("Please choose a payment method.");
  });

  it("rejects an empty bag and out-of-range quantities", () => {
    expect(checkoutSchema.safeParse({ ...valid, lines: [] }).success).toBe(false);
    expect(
      checkoutSchema.safeParse({ ...valid, lines: [{ ...valid.lines[0], quantity: 11 }] }).success,
    ).toBe(false);
  });
});

describe("createReference", () => {
  it("produces a GM-prefixed, URL-safe reference", () => {
    const reference = createReference(1_700_000_000_000, () => 0.5);
    expect(reference).toMatch(/^GM-[0-9A-Z]+-[0-9A-Z]{6}$/);
  });

  it("differs for different random draws", () => {
    expect(createReference(1, () => 0.1)).not.toBe(createReference(1, () => 0.9));
  });
});

describe("verifyTransaction", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("maps a Paystack verification response", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_test_example");
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          status: true,
          message: "ok",
          data: { status: "success", reference: "GM-1", amount: 145_000, currency: "GHS", channel: "mobile_money" },
        }),
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await verifyTransaction("GM-1");
    expect(result).toEqual({ status: "success", reference: "GM-1", amount: 145_000, currency: "GHS", channel: "mobile_money" });
    expect(String(fetchMock.mock.calls[0][0])).toContain("/transaction/verify/GM-1");
  });

  it("treats unrecognised statuses as unknown and missing channels as null", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_test_example");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({ status: true, message: "ok", data: { status: "reversed", reference: "GM-2", amount: 1, currency: "GHS" } }),
        ),
      ),
    );
    const result = await verifyTransaction("GM-2");
    expect(result.status).toBe("unknown");
    expect(result.channel).toBeNull();
  });

  it("throws when verification fails", async () => {
    vi.stubEnv("PAYSTACK_SECRET_KEY", "sk_test_example");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: false, message: "Transaction not found" }), { status: 400 })),
    );
    await expect(verifyTransaction("GM-404")).rejects.toThrow("Transaction not found");
  });
});
