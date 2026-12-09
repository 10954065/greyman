"use client";

import { ArrowDown } from "lucide-react";
import { motion, useScroll } from "motion/react";
import { useSyncExternalStore } from "react";

import { getJumpDirection, type JumpDirection } from "@/lib/scroll-jump";

const RING_RADIUS = 23;

function subscribe(onChange: () => void): () => void {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function readDirection(): JumpDirection | null {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  return getJumpDirection(window.scrollY, maxScroll);
}

/**
 * A quiet floating control: in the first half of a page it jumps to the end,
 * past halfway it turns and returns to the top. The ring traces how far the
 * reader has come. Smoothness comes from the page's CSS scroll-behavior,
 * which already falls back to an instant jump under reduced motion.
 */
export function ScrollJumpButton() {
  const direction = useSyncExternalStore(subscribe, readDirection, () => null);
  const { scrollYProgress } = useScroll();

  const isUp = direction === "up";
  const isHidden = direction === null;

  const jump = () => {
    const top = isUp ? 0 : document.documentElement.scrollHeight;
    window.scrollTo({ top });
  };

  return (
    <button
      type="button"
      onClick={jump}
      aria-label={isUp ? "Back to top" : "Jump to the end of the page"}
      aria-hidden={isHidden || undefined}
      tabIndex={isHidden ? -1 : undefined}
      className={`group fixed right-4 bottom-4 z-[35] grid size-12 place-items-center rounded-full border border-line bg-ivory/85 text-ink shadow-[0_8px_30px_-12px_rgb(0_0_0/0.35)] backdrop-blur-md transition-[opacity,translate] duration-700 ease-luxe hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink lg:right-8 lg:bottom-8 lg:size-14 ${
        isHidden ? "pointer-events-none translate-y-4 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
        <motion.circle
          cx="24"
          cy="24"
          r={RING_RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <ArrowDown
        aria-hidden="true"
        strokeWidth={1.25}
        className={`size-4 transition-transform duration-700 ease-luxe lg:size-[1.125rem] ${
          isUp ? "rotate-180 group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"
        }`}
      />
    </button>
  );
}
