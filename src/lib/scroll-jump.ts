export type JumpDirection = "up" | "down";

/** Pages that scroll less than this don't need a jump control. */
export const MIN_SCROLLABLE_PX = 600;

/**
 * Which way the jump control should send the reader: down to the end while
 * they are in the first half of the page, back up to the top after that.
 * Returns null when the page is too short to bother.
 */
export function getJumpDirection(scrollY: number, maxScroll: number): JumpDirection | null {
  if (maxScroll < MIN_SCROLLABLE_PX) return null;
  return scrollY < maxScroll / 2 ? "down" : "up";
}
