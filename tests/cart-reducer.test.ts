import { describe, expect, it } from "vitest";

import {
  EMPTY_CART,
  MAX_LINE_QUANTITY,
  cartItemCount,
  cartReducer,
  lineKey,
  parseStoredCart,
  type CartLine,
} from "@/lib/cart/cart-reducer";

const aura: CartLine = { productSlug: "aura-slide", colorId: "cognac", size: "42", quantity: 1 };
const tee: CartLine = { productSlug: "signature-script-tee", colorId: "white", size: "M", quantity: 2 };

describe("cartReducer", () => {
  it("adds a new line to an empty bag", () => {
    const state = cartReducer(EMPTY_CART, { type: "add", line: aura });
    expect(state.lines).toEqual([aura]);
  });

  it("merges quantities when the same variant is added twice", () => {
    const once = cartReducer(EMPTY_CART, { type: "add", line: aura });
    const twice = cartReducer(once, { type: "add", line: { ...aura, quantity: 2 } });
    expect(twice.lines).toHaveLength(1);
    expect(twice.lines[0].quantity).toBe(3);
  });

  it("keeps different sizes of the same product as separate lines", () => {
    const state = [aura, { ...aura, size: "43" }].reduce(
      (acc, line) => cartReducer(acc, { type: "add", line }),
      EMPTY_CART,
    );
    expect(state.lines).toHaveLength(2);
  });

  it("caps a line at the maximum quantity", () => {
    const state = cartReducer(EMPTY_CART, { type: "add", line: { ...aura, quantity: 99 } });
    expect(state.lines[0].quantity).toBe(MAX_LINE_QUANTITY);
  });

  it("never mutates the previous state", () => {
    const before = cartReducer(EMPTY_CART, { type: "add", line: aura });
    const snapshot = structuredClone(before);
    cartReducer(before, { type: "add", line: aura });
    cartReducer(before, { type: "setQuantity", key: lineKey(aura), quantity: 5 });
    expect(before).toEqual(snapshot);
  });

  it("updates quantity for a single line", () => {
    const state = cartReducer({ lines: [aura, tee] }, { type: "setQuantity", key: lineKey(tee), quantity: 4 });
    expect(state.lines.find((line) => line.productSlug === tee.productSlug)?.quantity).toBe(4);
    expect(state.lines.find((line) => line.productSlug === aura.productSlug)?.quantity).toBe(1);
  });

  it("removes a line when quantity drops to zero", () => {
    const state = cartReducer({ lines: [aura, tee] }, { type: "setQuantity", key: lineKey(aura), quantity: 0 });
    expect(state.lines).toEqual([tee]);
  });

  it("removes and clears lines", () => {
    const removed = cartReducer({ lines: [aura, tee] }, { type: "remove", key: lineKey(tee) });
    expect(removed.lines).toEqual([aura]);
    expect(cartReducer(removed, { type: "clear" })).toEqual(EMPTY_CART);
  });

  it("hydrates from persisted state", () => {
    expect(cartReducer(EMPTY_CART, { type: "hydrate", state: { lines: [tee] } }).lines).toEqual([tee]);
  });
});

describe("cartItemCount", () => {
  it("sums quantities across lines", () => {
    expect(cartItemCount({ lines: [aura, tee] })).toBe(3);
    expect(cartItemCount(EMPTY_CART)).toBe(0);
  });
});

describe("parseStoredCart", () => {
  it("returns an empty bag for missing or malformed data", () => {
    expect(parseStoredCart(null)).toEqual(EMPTY_CART);
    expect(parseStoredCart("not json")).toEqual(EMPTY_CART);
    expect(parseStoredCart("42")).toEqual(EMPTY_CART);
    expect(parseStoredCart(JSON.stringify({ lines: "nope" }))).toEqual(EMPTY_CART);
  });

  it("drops invalid lines and clamps quantities", () => {
    const raw = JSON.stringify({
      lines: [aura, { productSlug: "x" }, { ...tee, quantity: 500 }, { ...tee, size: "L", quantity: -3 }],
    });
    const parsed = parseStoredCart(raw);
    expect(parsed.lines).toHaveLength(3);
    expect(parsed.lines[1].quantity).toBe(MAX_LINE_QUANTITY);
    expect(parsed.lines[2].quantity).toBe(1);
  });
});
