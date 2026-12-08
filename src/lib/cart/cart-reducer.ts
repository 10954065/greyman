/**
 * Pure, immutable shopping-bag state. No React or browser APIs here, so the
 * logic is easy to test and can be reused on the server.
 */

export const MAX_LINE_QUANTITY = 10;

export interface CartLine {
  productSlug: string;
  colorId: string;
  size: string;
  quantity: number;
}

export interface CartState {
  lines: CartLine[];
}

export type CartAction =
  | { type: "add"; line: CartLine }
  | { type: "setQuantity"; key: string; quantity: number }
  | { type: "remove"; key: string }
  | { type: "clear" }
  | { type: "hydrate"; state: CartState };

export const EMPTY_CART: CartState = { lines: [] };

/** Stable identity for a product + variant combination. */
export function lineKey(line: Pick<CartLine, "productSlug" | "colorId" | "size">): string {
  return `${line.productSlug}::${line.colorId}::${line.size}`;
}

function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_LINE_QUANTITY, Math.max(1, Math.floor(quantity)));
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const key = lineKey(action.line);
      const existing = state.lines.find((line) => lineKey(line) === key);
      if (existing) {
        return {
          lines: state.lines.map((line) =>
            lineKey(line) === key
              ? { ...line, quantity: clampQuantity(line.quantity + action.line.quantity) }
              : line,
          ),
        };
      }
      return {
        lines: [...state.lines, { ...action.line, quantity: clampQuantity(action.line.quantity) }],
      };
    }
    case "setQuantity": {
      if (action.quantity <= 0) {
        return { lines: state.lines.filter((line) => lineKey(line) !== action.key) };
      }
      return {
        lines: state.lines.map((line) =>
          lineKey(line) === action.key ? { ...line, quantity: clampQuantity(action.quantity) } : line,
        ),
      };
    }
    case "remove":
      return { lines: state.lines.filter((line) => lineKey(line) !== action.key) };
    case "clear":
      return EMPTY_CART;
    case "hydrate":
      return action.state;
    default:
      return state;
  }
}

export function cartItemCount(state: CartState): number {
  return state.lines.reduce((total, line) => total + line.quantity, 0);
}

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.productSlug === "string" &&
    typeof candidate.colorId === "string" &&
    typeof candidate.size === "string" &&
    typeof candidate.quantity === "number"
  );
}

/**
 * Parses persisted cart JSON defensively. Anything malformed is dropped rather
 * than crashing the storefront.
 */
export function parseStoredCart(raw: string | null): CartState {
  if (!raw) return EMPTY_CART;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return EMPTY_CART;
    const lines = (parsed as { lines?: unknown }).lines;
    if (!Array.isArray(lines)) return EMPTY_CART;
    return {
      lines: lines.filter(isCartLine).map((line) => ({ ...line, quantity: clampQuantity(line.quantity) })),
    };
  } catch {
    return EMPTY_CART;
  }
}
