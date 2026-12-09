"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { BrandImage } from "@/components/ui/brand-image";
import { ButtonLink } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { images } from "@/data/images";

/** Resting opacity of "the noise": quieter, still ≥3:1 for display text. */
const NOISE_FLOOR = 0.5;

/**
 * Two frames drift at different speeds around a single line. As the section
 * passes, "the noise" quietly recedes: the headline acts out its meaning.
 */
export function Campaign() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const range = (from: number, to: number) => (reduceMotion ? [0, 0] : [from, to]);

  const slowY = useTransform(scrollYProgress, [0, 1], range(80, -80));
  const fastY = useTransform(scrollYProgress, [0, 1], range(200, -200));
  const noiseOpacity = useTransform(scrollYProgress, [0.3, 0.55], [1, reduceMotion ? 1 : NOISE_FLOOR]);

  return (
    <section ref={ref} aria-labelledby="campaign-title" className="grain relative overflow-hidden py-section">
      <div className="container-site relative">
        {/* Side frames (wide screens): held in the margins, clear of the text. */}
        <motion.div
          style={{ y: fastY }}
          className="absolute top-0 right-gutter hidden aspect-4/5 w-[15vw] max-w-[18rem] overflow-hidden xl:block"
        >
          <BrandImage image={images.windowPlaces} fill sizes="15vw" className="object-cover grayscale" />
        </motion.div>
        <motion.div
          style={{ y: slowY }}
          className="absolute bottom-0 left-gutter hidden aspect-4/5 w-[17vw] max-w-[20rem] overflow-hidden xl:block"
        >
          <BrandImage image={images.whiteTeeMonochrome} fill sizes="17vw" className="object-cover object-top" />
        </motion.div>

        <div className="relative mx-auto max-w-3xl text-center xl:py-28">
          <p className="eyebrow text-mute">The world of Greyman</p>
          <h2 id="campaign-title" className="mt-8 font-serif text-display font-light text-balance">
            Luxury, without{" "}
            <motion.em style={{ opacity: noiseOpacity }} className="inline-block font-light">
              the noise.
            </motion.em>
          </h2>
          <p className="mx-auto mt-10 max-w-lg text-lede text-charcoal">
            Concrete, nature, places. A way of dressing that brings character to a space, warmth to a room, and a
            story that only grows with time.
          </p>
          <ButtonLink href="/philosophy" variant="outline" className="mt-12">
            Explore the world of Greyman
          </ButtonLink>
        </div>

        {/* Narrower screens: the two frames as a staggered pair beneath the copy. */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:gap-6 xl:hidden">
          <div className="relative aspect-4/5 overflow-hidden">
            <BrandImage image={images.whiteTeeMonochrome} fill sizes="(min-width: 768px) 24rem, 50vw" className="object-cover object-top" />
          </div>
          <div className="relative mt-16 aspect-4/5 overflow-hidden">
            <BrandImage image={images.windowPlaces} fill sizes="(min-width: 768px) 24rem, 50vw" className="object-cover grayscale" />
          </div>
        </div>
      </div>
    </section>
  );
}
