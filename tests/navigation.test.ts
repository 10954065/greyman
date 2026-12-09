import { describe, expect, it } from "vitest";

import { isActivePath } from "@/lib/navigation";

describe("isActivePath", () => {
  it("matches home only on the root path", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/shop", "/")).toBe(false);
  });

  it("matches a section and its nested pages", () => {
    expect(isActivePath("/collections", "/collections")).toBe(true);
    expect(isActivePath("/collections/aura", "/collections")).toBe(true);
  });

  it("does not match a different section that shares a prefix", () => {
    expect(isActivePath("/shopping", "/shop")).toBe(false);
    expect(isActivePath("/philosophy", "/shop")).toBe(false);
  });
});
