"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";

import { BrandImage } from "@/components/ui/brand-image";
import { ButtonLink } from "@/components/ui/button";
import { images } from "@/data/images";
import { site } from "@/data/site";

function delay(seconds: number): CSSProperties {
  return { animationDelay: `${seconds}s` };
}

/** Masked line reveal: each line rises out of its own clipping box. */
function RevealLine({ children, at }: { children: ReactNode; at: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span className="block animate-rise" style={delay(at)}>
        {children}
      </span>
    </span>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "14%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, reduceMotion ? 1 : 0]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex h-[100svh] min-h-[640px] items-end overflow-hidden bg-ink text-ivory"
    >
      <motion.div className="absolute inset-0 -z-10" style={{ y: imageY }}>
        {/* On narrow screens the frame extends upward so the photographed
            wordmark sits clear of the headline. */}
        <div className="absolute inset-x-0 -top-[18%] bottom-0 animate-hero-image sm:top-0">
          <BrandImage
            image={images.atriumCampaign}
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-[50%_50%]"
          />
        </div>
        {/* Legibility: a low, soft fall-off behind the copy only. */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-ink/35" />
      </motion.div>

      <motion.div style={{ opacity: copyOpacity }} className="container-site w-full pb-12 sm:pb-16 lg:pb-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow animate-fade-up text-ivory/80" style={delay(0.5)}>
              {site.origin} · {site.coordinates}
            </p>
            <h1 id="hero-title" className="mt-5 font-serif text-display font-light">
              <RevealLine at={0.65}>The new</RevealLine>
              <RevealLine at={0.8}>
                <em className="font-light">luxury.</em>
              </RevealLine>
            </h1>
            <p className="mt-6 max-w-md animate-fade-up text-lede text-ivory/85" style={delay(1.15)}>
              Made with intention. Worn with meaning.
            </p>
          </div>

          <div className="flex animate-fade-up flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row" style={delay(1.35)}>
            <ButtonLink href="/philosophy" variant="light">
              Discover Greyman
            </ButtonLink>
            <ButtonLink href="/shop" variant="light" className="border-transparent hover:border-ivory">
              Explore the collection
            </ButtonLink>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
