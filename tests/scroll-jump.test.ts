import { describe, expect, it } from "vitest";

import { getJumpDirection, MIN_SCROLLABLE_PX } from "@/lib/scroll-jump";

describe("getJumpDirection", () => {
  it("points down while the reader is in the first half of the page", () => {
    expect(getJumpDirection(0, 4000)).toBe("down");
    expect(getJumpDirection(1999, 4000)).toBe("down");
  });

  it("points up once the reader is past halfway", () => {
    expect(getJumpDirection(2000, 4000)).toBe("up");
    expect(getJumpDirection(4000, 4000)).toBe("up");
  });

  it("hides on pages too short to need it", () => {
    expect(getJumpDirection(0, MIN_SCROLLABLE_PX - 1)).toBeNull();
    expect(getJumpDirection(0, 0)).toBeNull();
  });
});
