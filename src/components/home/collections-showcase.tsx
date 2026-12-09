"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import { useState, type PointerEvent } from "react";

import { BrandImage } from "@/components/ui/brand-image";
import { Reveal } from "@/components/ui/reveal";
import { getCollections } from "@/lib/catalog/repository";

const FOLLOW_SPRING = { stiffness: 170, damping: 22, mass: 0.5 };

/**
 * An editorial index of the houses. On desktop a single frame follows the
 * mouse and cross-fades between collections; on touch each row carries its
 * own thumbnail.
 */
export function CollectionsShowcase() {
  const collections = getCollections();
  const [active, setActive] = useState<number | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, FOLLOW_SPRING);
  const y = useSpring(pointerY, FOLLOW_SPRING);

  const handlePointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - bounds.left);
    pointerY.set(event.clientY - bounds.top);
  };

  return (
    <section aria-labelledby="collections-title" className="py-section">
      <div className="container-site">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <p className="eyebrow text-mute lg:col-span-3">The collections</p>
          <h2 id="collections-title" className="font-serif text-headline font-light text-balance lg:col-span-8">
            Three expressions of one <em className="font-light">quiet standard.</em>
          </h2>
        </Reveal>

        <div className="relative mt-16 lg:mt-24">
          <ul
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setActive(null)}
            className="group/list border-t border-line"
          >
            {collections.map((collection, index) => (
              <li
                key={collection.slug}
                className="border-b border-line transition-opacity duration-500 ease-luxe lg:group-hover/list:opacity-35 lg:hover:!opacity-100"
              >
                <Link
                  href={`/collections/${collection.slug}`}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-7 sm:gap-8 lg:grid-cols-[4rem_1fr_18rem_auto] lg:py-10"
                >
                  <span className="eyebrow self-start pt-3 text-mute tabular-nums lg:pt-5">0{index + 1}</span>
                  <span className="min-w-0">
                    <span className="block font-serif text-[clamp(2.5rem,1.4rem+5vw,7.5rem)] leading-[0.95] font-light tracking-[-0.02em] transition-transform duration-700 ease-luxe group-hover:translate-x-3 group-hover:italic">
                      {collection.name}
                    </span>
                    <span className="mt-2 block text-body text-mute lg:hidden">{collection.statement}</span>
                  </span>
                  <span className="hidden lg:block">
                    <span className="eyebrow block text-mute">{collection.categoryLabel}</span>
                    <span className="mt-2 block text-body text-charcoal">{collection.statement}</span>
                  </span>
                  <span className="relative block aspect-4/5 w-16 overflow-hidden bg-paper sm:w-20 lg:hidden">
                    <BrandImage image={collection.image} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1}
                    className="hidden size-8 transition-transform duration-700 ease-luxe group-hover:rotate-45 lg:block"
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mouse-follow frame (desktop only, decorative). */}
          <motion.div
            aria-hidden="true"
            style={{ x, y }}
            className="pointer-events-none absolute top-0 left-0 z-10 hidden lg:block"
          >
            <motion.div
              initial={false}
              animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.85 : 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative -mt-[11rem] -ml-[8.5rem] aspect-4/5 w-[17rem] overflow-hidden bg-paper shadow-[0_40px_80px_-40px_rgba(17,17,17,0.45)]"
            >
              {collections.map((collection, index) => (
                <BrandImage
                  key={collection.slug}
                  image={collection.image}
                  alt=""
                  fill
                  sizes="272px"
                  className={`object-cover transition-[opacity,scale] duration-700 ease-luxe ${
                    active === index ? "scale-100 opacity-100" : "scale-110 opacity-0"
                  }`}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
