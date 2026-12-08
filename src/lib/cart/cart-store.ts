import { EMPTY_CART, cartReducer, parseStoredCart, type CartAction, type CartState } from "./cart-reducer";

/**
 * The bag as an external store backed by localStorage, read through
 * `useSyncExternalStore`. Keeps tabs in sync and falls back to in-memory
 * state when storage is unavailable (private mode, quota exceeded).
 */

export const STORAGE_KEY = "greyman.bag.v1";

type Listener = () => void;

const listeners = new Set<Listener>();
let current: CartState = EMPTY_CART;
let isInitialised = false;
let isStorageListenerAttached = false;

function readStorage(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStorage(state: CartState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Not persisted, but the in-memory bag keeps working for this session.
  }
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

function ensureInitialised(): void {
  if (isInitialised || typeof window === "undefined") return;
  current = parseStoredCart(readStorage());
  isInitialised = true;
}

function onStorage(event: StorageEvent): void {
  if (event.key !== STORAGE_KEY) return;
  current = parseStoredCart(event.newValue);
  // Another tab's state is authoritative; never let a later lazy read replace it.
  isInitialised = true;
  emit();
}

export function subscribeCart(listener: Listener): () => void {
  listeners.add(listener);
  if (!isStorageListenerAttached) {
    window.addEventListener("storage", onStorage);
    isStorageListenerAttached = true;
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && isStorageListenerAttached) {
      window.removeEventListener("storage", onStorage);
      isStorageListenerAttached = false;
    }
  };
}

export function getCartSnapshot(): CartState {
  ensureInitialised();
  return current;
}

export function getServerCartSnapshot(): CartState {
  return EMPTY_CART;
}

export function dispatchCart(action: CartAction): void {
  ensureInitialised();
  const next = cartReducer(current, action);
  if (next === current) return;
  current = next;
  writeStorage(current);
  emit();
}
