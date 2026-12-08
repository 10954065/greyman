"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

import { site } from "@/data/site";

const MIN_LINE_OPACITY = 0.38;

/** Indentation rhythm for each line: an intentional, off-grid cadence. */
const OFFSETS = ["lg:pl-0", "lg:pl-[14%]", "lg:pl-[6%]", "lg:pl-[28%]"];

type LineProps = {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isFinal: boolean;
  reduceMotion: boolean;
};

function ManifestoLine({ text, index, total, progress, isFinal, reduceMotion }: LineProps) {
  const start = index / (total + 1);
  const end = start + 1 / (total + 1);
  // The resting state stays legible (≥3:1 for display text) for anyone who pauses.
  const opacity = useTransform(progress, [start, end], [reduceMotion ? 1 : MIN_LINE_OPACITY, 1]);
  const x = useTransform(progress, [start, end], [reduceMotion ? 0 : -16, 0]);

  return (
    <motion.p
      style={{ opacity, x }}
      className={`font-serif text-display font-light ${OFFSETS[index] ?? ""} ${isFinal ? "italic" : ""}`}
    >
      {text}
    </motion.p>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const lines = site.manifesto;

  return (
    <section ref={ref} aria-labelledby="manifesto-title" className="bg-ink py-section text-ivory">
      <div className="container-site">
        <div className="flex items-center justify-between border-b border-ivory/15 pb-6">
          <h2 id="manifesto-title" className="eyebrow text-ivory/60">
            Our philosophy
          </h2>
          <p className="text-micro uppercase text-ivory/60">{site.coordinates}</p>
        </div>

        <div className="mt-16 space-y-2 lg:mt-24 lg:space-y-4">
          {lines.map((line, index) => (
            <ManifestoLine
              key={line}
              text={line}
              index={index}
              total={lines.length}
              progress={scrollYProgress}
              isFinal={index === lines.length - 1}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        <p className="mt-16 max-w-md text-lede text-ivory/70 lg:mt-24 lg:ml-auto">
          The hours unseen. The details that matter. The mark of the maker. At GREYMAN, the best pieces carry
          something beyond their form.
        </p>
      </div>
    </section>
  );
}
