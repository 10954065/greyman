"use client";

import { motion, type Variants } from "motion/react";
import type { CSSProperties } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const WORD = "GREYMAN";
const LETTERS = WORD.split("");
const CENTER = (LETTERS.length - 1) / 2;
const EASE = [0.22, 1, 0.36, 1] as const;
/** Horizontal gather (px per letter from centre) before the title settles. */
const GATHER_PX = 14;
/** Seconds between each ring of letters, working outwards from the centre. */
const STAGGER_S = 0.14;

/**
 * Closing title card. The letters surface out of a blur and drift apart from
 * the centre, a band of light passes across the word now and then, and a
 * mirrored reflection fades into the dark beneath it. Purely decorative.
 */
export function FooterWordmark() {
  const reduceMotion = usePrefersReducedMotion();

  const letter: Variants = {
    hidden: (offset: number) =>
      reduceMotion ? { opacity: 1 } : { opacity: 0, filter: "blur(14px)", x: -offset * GATHER_PX },
    visible: (offset: number) => ({
      opacity: 1,
      filter: "blur(0px)",
      x: 0,
      transition: { duration: 2, delay: Math.abs(offset) * STAGGER_S, ease: EASE },
    }),
  };

  const reflection: Variants = {
    hidden: { opacity: reduceMotion ? 1 : 0 },
    visible: { opacity: 1, transition: { duration: 2.4, delay: 0.8, ease: EASE } },
  };

  return (
    <motion.div
      aria-hidden="true"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      className="group relative mt-24 flex select-none flex-col items-center lg:mt-32"
    >
      <p className="relative font-sans text-[clamp(1.5rem,4.6vw,3.75rem)] leading-none font-light tracking-[0.62em] text-ivory/65 [padding-left:0.62em]">
        {LETTERS.map((char, index) => {
          const offset = index - CENTER;
          return (
            // Outer span drifts on hover; inner span runs the entrance.
            <span
              key={`${char}-${index}`}
              style={{ "--drift": offset } as CSSProperties}
              className="inline-block transition-transform duration-[1400ms] ease-luxe group-hover:translate-x-[calc(var(--drift)*0.09em)]"
            >
              <motion.span custom={offset} variants={letter} className="inline-block">
                {char}
              </motion.span>
            </span>
          );
        })}
        {/* Light sweep, clipped to the letterforms. */}
        <span className="sheen absolute inset-0 animate-sheen [padding-left:0.62em]">
          {WORD}
        </span>
      </p>

      {/* Reflection: mirrored, softened, and gone within a few millimetres. */}
      <motion.p
        variants={reflection}
        className="mt-1 -scale-y-100 font-sans text-[clamp(1.5rem,4.6vw,3.75rem)] leading-none font-light tracking-[0.62em] text-ivory/35 blur-[1.5px] [mask-image:linear-gradient(to_top,black,transparent_72%)] [padding-left:0.62em]"
      >
        {WORD}
      </motion.p>

      <motion.p variants={reflection} className="mt-6 font-serif text-lede font-light text-ivory/45 italic">
        The new luxury.
      </motion.p>
    </motion.div>
  );
}
