import { describe, expect, it } from "vitest";

import { createRateLimiter, newsletterSchema, validateEmail } from "@/lib/newsletter";

describe("newsletter validation", () => {
  it("accepts and trims a valid address", () => {
    const parsed = newsletterSchema.parse({ email: "  reader@example.com " });
    expect(parsed.email).toBe("reader@example.com");
    expect(parsed.company).toBe("");
  });

  it("explains what is wrong with an invalid address", () => {
    expect(validateEmail("")).toBe("Please enter your email address.");
    expect(validateEmail("not-an-email")).toBe("Please enter a valid email address.");
    expect(validateEmail(`${"a".repeat(250)}@example.com`)).toBe("That email address is too long.");
    expect(validateEmail("reader@example.com")).toBeNull();
  });

  it("lets the honeypot through validation so the route can drop it silently", () => {
    const parsed = newsletterSchema.parse({ email: "bot@example.com", company: "Spam Inc" });
    expect(parsed.company).toBe("Spam Inc");
  });
});

describe("createRateLimiter", () => {
  it("allows up to the limit within a window, then blocks", () => {
    const isAllowed = createRateLimiter(2, 1_000);
    expect(isAllowed("ip", 0)).toBe(true);
    expect(isAllowed("ip", 10)).toBe(true);
    expect(isAllowed("ip", 20)).toBe(false);
    expect(isAllowed("other", 20)).toBe(true);
  });

  it("frees capacity once the window passes", () => {
    const isAllowed = createRateLimiter(1, 1_000);
    expect(isAllowed("ip", 0)).toBe(true);
    expect(isAllowed("ip", 500)).toBe(false);
    expect(isAllowed("ip", 1_200)).toBe(true);
  });
});
