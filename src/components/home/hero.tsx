"use client";

import { ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Link from "next/link";
import { useRef, type CSSProperties, type ReactNode } from "react";

import { BrandImage } from "@/components/ui/brand-image";
import { ButtonLink } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { images } from "@/data/images";
import { site } from "@/data/site";

/** Share of the scroll distance spent opening the window to full bleed. */
const OPEN_END = 0.72;
/** The photograph starts slightly small so its own wordmark sits whole in the window. */
const IMAGE_REST_SCALE = 0.8;

function delay(seconds: number): CSSProperties {
  return { animationDelay: `${seconds}s` };
}

/** Masked line reveal: each line rises out of its own clipping box. */
function RevealLine({ children, at }: { children: ReactNode; at: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <span className="block animate-rise" style={delay(at)}>
        {children}
      </span>
    </span>
  );
}

type HeadlineProps = {
  leftX: MotionValue<string>;
  rightX: MotionValue<string>;
  opacity: MotionValue<number>;
  className?: string;
  id?: string;
  isDecorative?: boolean;
};

/**
 * The two-line headline. It renders twice: once in ink over the ivory ground,
 * and once in ivory clipped to the photograph, so every letter keeps its
 * contrast as the window passes beneath it.
 */
function Headline({ leftX, rightX, opacity, className = "", id, isDecorative = false }: HeadlineProps) {
  const Tag = isDecorative ? "p" : "h1";
  return (
    <motion.div
      aria-hidden={isDecorative || undefined}
      style={{ opacity }}
      className={`pointer-events-none absolute inset-0 flex flex-col justify-center ${className}`}
    >
      <Tag
        id={id}
        className="container-site font-serif text-[clamp(4.25rem,1rem+15vw,17rem)] leading-[0.86] font-light tracking-[-0.035em]"
      >
        <motion.span className="block" style={{ x: leftX }}>
          <RevealLine at={0.35}>The new</RevealLine>
        </motion.span>
        {/* Below desktop the lines part around the window; wider screens let them cross it. */}
        <motion.span className="mt-[30svh] block text-right lg:mt-[5svh]" style={{ x: rightX }}>
          <RevealLine at={0.5}>
            <em className="font-light">luxury.</em>
          </RevealLine>
        </motion.span>
      </Tag>
    </motion.div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const still = (value: number) => (reduceMotion ? 0 : value);
  const open = useTransform(scrollYProgress, [0, OPEN_END], [0, still(1)]);
  const imageScale = useTransform(scrollYProgress, [0, OPEN_END], [IMAGE_REST_SCALE, reduceMotion ? IMAGE_REST_SCALE : 1]);
  const leftX = useTransform(scrollYProgress, [0, 0.6], ["0vw", `${still(-22)}vw`]);
  const rightX = useTransform(scrollYProgress, [0, 0.6], ["0vw", `${still(22)}vw`]);
  const headlineOpacity = useTransform(scrollYProgress, [0.12, 0.5], [1, reduceMotion ? 1 : 0]);
  const chromeOpacity = useTransform(scrollYProgress, [0, 0.18], [1, reduceMotion ? 1 : 0]);
  const finaleOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, reduceMotion ? 0 : 1]);
  const finaleY = useTransform(scrollYProgress, [0.7, 0.95], [24, 0]);
  // Hidden layers leave the tab order and stop catching clicks.
  const chromeVisibility = useTransform(scrollYProgress, (v) => (v < 0.2 || reduceMotion ? "visible" : "hidden"));
  const finaleVisibility = useTransform(scrollYProgress, (v) => (v > 0.72 && !reduceMotion ? "visible" : "hidden"));

  const frameStyle = { "--p": open } as unknown as CSSProperties;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative h-[190svh] bg-ivory motion-reduce:h-svh lg:h-[230svh] lg:motion-reduce:h-svh"
    >
      <motion.div style={frameStyle} className="sticky top-0 isolate h-svh min-h-[560px] overflow-hidden">
        {/* 1. Ink headline on the ivory ground. */}
        <Headline id="hero-title" leftX={leftX} rightX={rightX} opacity={headlineOpacity} className="text-ink" />

        {/* 2. The window: one photograph that opens to full bleed on scroll. */}
        <div className="hero-frame absolute inset-0 z-10 bg-ink">
          <div className="absolute inset-0 animate-hero-image">
            <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
              <BrandImage
                image={images.atriumCampaign}
                fill
                priority
                quality={90}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          <div className="absolute inset-0 bg-ink/15" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />
        </div>

        {/* 3. Ivory copy of the headline, visible only inside the window. */}
        <Headline
          isDecorative
          leftX={leftX}
          rightX={rightX}
          opacity={headlineOpacity}
          className="hero-frame z-20 text-ivory"
        />

        {/* Resting chrome: coordinates, promise, and the way in. */}
        <motion.div style={{ opacity: chromeOpacity, visibility: chromeVisibility }} className="absolute inset-0 z-30">
          <div className="container-site flex h-full flex-col justify-between pt-28 pb-8 lg:pt-32 lg:pb-10">
            <div className="flex animate-fade-up items-start justify-between gap-6" style={delay(0.9)}>
              <p className="eyebrow text-mute">{site.origin}</p>
              <p className="eyebrow text-right text-mute">{site.coordinates}</p>
            </div>
            <div className="grid animate-fade-up items-end gap-6 sm:grid-cols-[1fr_auto]" style={delay(1.05)}>
              <p className="max-w-[17rem] text-lede leading-snug text-charcoal">
                Made with intention. Worn with meaning.
              </p>
              <div className="flex items-center gap-8">
                <ButtonLink href="/philosophy" variant="text">
                  Discover Greyman
                </ButtonLink>
                <span className="hidden items-center gap-2 eyebrow text-mute sm:inline-flex" aria-hidden="true">
                  Scroll <ArrowDown className="size-3 animate-bounce" strokeWidth={1.5} />
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Finale: once the window is fully open. */}
        <motion.div
          style={{ opacity: finaleOpacity, y: finaleY, visibility: finaleVisibility }}
          className="absolute inset-x-0 bottom-0 z-30 text-ivory"
        >
          <div className="container-site flex flex-col items-start gap-8 pb-12 sm:flex-row sm:items-end sm:justify-between lg:pb-16">
            <div>
              <p className="eyebrow text-ivory/70">{site.coordinates}</p>
              <p className="mt-4 max-w-xl font-serif text-headline font-light">
                Made slowly. <em className="font-light">Made by a human.</em>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/philosophy" variant="light">
                Discover Greyman
              </ButtonLink>
              <Link
                href="/shop"
                className="inline-flex min-h-12 items-center px-2 eyebrow link-draw text-ivory"
              >
                Explore the collection
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
