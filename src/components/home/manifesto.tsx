"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

import { BrandImage } from "@/components/ui/brand-image";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { images } from "@/data/images";
import { site } from "@/data/site";
import type { ImageAsset } from "@/types/catalog";

const MIN_LINE_OPACITY = 0.38;

/** Indentation rhythm for each line: an intentional, off-grid cadence. */
const OFFSETS = ["lg:pl-0", "lg:pl-[14%]", "lg:pl-[6%]", "lg:pl-[24%]"];

/** A small frame set into each line: the sketch, the cloth, the hand. */
const INLAYS: (ImageAsset | null)[] = [
  images.scrapbookPencil,
  images.trouserIvoryWaistband,
  images.scriptTeeWhitePortrait,
  null,
];

type LineProps = {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
};

function ManifestoLine({ text, index, total, progress, reduceMotion }: LineProps) {
  const start = index / (total + 1);
  const end = start + 1 / (total + 1);
  const isFinal = index === total - 1;
  const inlay = INLAYS[index] ?? null;

  // The resting state stays legible (≥3:1 for display text) for anyone who pauses.
  const opacity = useTransform(progress, [start, end], [reduceMotion ? 1 : MIN_LINE_OPACITY, 1]);
  const x = useTransform(progress, [start, end], [reduceMotion ? 0 : -16, 0]);
  const reveal = useTransform(progress, [start, end], [reduceMotion ? 0 : 50, 0]);
  const clipPath = useTransform(reveal, (inset) => `inset(0% ${inset}% 0% ${inset}%)`);

  return (
    <motion.p
      style={{ opacity, x }}
      className={`font-serif text-display font-light ${OFFSETS[index] ?? ""} ${isFinal ? "italic" : ""}`}
    >
      {text}
      {inlay && (
        <motion.span
          aria-hidden="true"
          style={{ clipPath }}
          className="relative ml-[0.25em] inline-block h-[0.72em] w-[1.5em] overflow-hidden bg-charcoal align-[-0.02em]"
        >
          <BrandImage image={inlay} alt="" fill sizes="240px" className="object-cover grayscale" />
        </motion.span>
      )}
    </motion.p>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const lines = site.manifesto;

  return (
    <section ref={ref} aria-labelledby="manifesto-title" className="bg-ink py-section text-ivory">
      <div className="container-site">
        <div className="flex items-center justify-between border-b border-ivory/15 pb-6">
          <h2 id="manifesto-title" className="eyebrow text-ivory/60">
            Our philosophy
          </h2>
          <p className="eyebrow text-ivory/60">{site.coordinates}</p>
        </div>

        <div className="mt-16 space-y-2 lg:mt-24 lg:space-y-4">
          {lines.map((line, index) => (
            <ManifestoLine
              key={line}
              text={line}
              index={index}
              total={lines.length}
              progress={scrollYProgress}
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
