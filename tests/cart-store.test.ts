import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type StorageListener = (event: { key: string | null; newValue: string | null }) => void;

function installWindow(options: { failWrites?: boolean; initial?: string } = {}) {
  const store = new Map<string, string>();
  if (options.initial) store.set("greyman.bag.v1", options.initial);
  const listeners = new Set<StorageListener>();
  const fakeWindow = {
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        if (options.failWrites) throw new Error("QuotaExceededError");
        store.set(key, value);
      },
    },
    addEventListener: (_type: string, listener: StorageListener) => listeners.add(listener),
    removeEventListener: (_type: string, listener: StorageListener) => listeners.delete(listener),
  };
  vi.stubGlobal("window", fakeWindow);
  return {
    store,
    fireStorage: (key: string, newValue: string | null) => listeners.forEach((listener) => listener({ key, newValue })),
    listenerCount: () => listeners.size,
  };
}

async function loadStore() {
  vi.resetModules();
  return import("@/lib/cart/cart-store");
}

const line = { productSlug: "aura-slide", colorId: "stone", size: "41", quantity: 1 };

describe("cart store", () => {
  beforeEach(() => vi.unstubAllGlobals());
  afterEach(() => vi.unstubAllGlobals());

  it("reads the persisted bag on first snapshot", async () => {
    installWindow({ initial: JSON.stringify({ lines: [line] }) });
    const store = await loadStore();
    expect(store.getCartSnapshot().lines).toEqual([line]);
    expect(store.getServerCartSnapshot().lines).toEqual([]);
  });

  it("persists dispatches and notifies subscribers", async () => {
    const env = installWindow();
    const store = await loadStore();
    const listener = vi.fn();
    const unsubscribe = store.subscribeCart(listener);

    store.dispatchCart({ type: "add", line });

    expect(listener).toHaveBeenCalledTimes(1);
    expect(JSON.parse(env.store.get(store.STORAGE_KEY) ?? "{}").lines).toEqual([line]);
    unsubscribe();
    expect(env.listenerCount()).toBe(0);
  });

  it("returns a stable snapshot and skips no-op updates", async () => {
    installWindow();
    const store = await loadStore();
    const listener = vi.fn();
    store.subscribeCart(listener);
    const before = store.getCartSnapshot();
    store.dispatchCart({ type: "remove", key: "missing::x::y" });
    expect(store.getCartSnapshot()).not.toBe(undefined);
    expect(store.getCartSnapshot().lines).toEqual(before.lines);
  });

  it("keeps working in memory when storage writes fail", async () => {
    installWindow({ failWrites: true });
    const store = await loadStore();
    store.dispatchCart({ type: "add", line });
    expect(store.getCartSnapshot().lines).toHaveLength(1);
  });

  it("syncs changes made in another tab and ignores unrelated keys", async () => {
    const env = installWindow();
    const store = await loadStore();
    const listener = vi.fn();
    store.subscribeCart(listener);

    env.fireStorage("unrelated", "x");
    expect(listener).not.toHaveBeenCalled();

    env.fireStorage(store.STORAGE_KEY, JSON.stringify({ lines: [line] }));
    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.getCartSnapshot().lines).toEqual([line]);
  });
});
