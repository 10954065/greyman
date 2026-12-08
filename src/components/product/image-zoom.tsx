"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState, type MouseEvent } from "react";

import { useModal } from "@/hooks/use-modal";
import type { ImageAsset } from "@/types/catalog";

type ImageZoomProps = {
  images: ImageAsset[];
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  productName: string;
};

const ZOOM_SCALE = 2.2;

export function ImageZoom({ images, index, onIndexChange, onClose, productName }: ImageZoomProps) {
  const isOpen = index !== null;
  const panelRef = useModal(isOpen, onClose);
  const [isZoomed, setIsZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const current = index !== null ? images[index] : undefined;
  const hasMany = images.length > 1;

  const go = (delta: number) => {
    if (index === null) return;
    setIsZoomed(false);
    onIndexChange((index + delta + images.length) % images.length);
  };

  const updateOrigin = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  const close = () => {
    setIsZoomed(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          key="zoom"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${productName}, image ${index + 1} of ${images.length}`}
          className="fixed inset-0 z-[60] flex flex-col bg-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(1);
            if (event.key === "ArrowLeft") go(-1);
          }}
        >
          <div className="flex h-16 shrink-0 items-center justify-between px-[var(--spacing-gutter)]">
            <p className="text-label tabular-nums text-mute">
              {index + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={close}
              data-autofocus
              className="-mr-2 inline-flex size-11 items-center justify-center"
              aria-label="Close zoom"
            >
              <X className="size-5" strokeWidth={1.25} />
            </button>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <button
              type="button"
              aria-label={isZoomed ? "Zoom out" : "Zoom in"}
              onClick={(event) => {
                updateOrigin(event);
                setIsZoomed((value) => !value);
              }}
              onMouseMove={(event) => isZoomed && updateOrigin(event)}
              className={`absolute inset-0 ${isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
            >
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                quality={90}
                className="object-contain transition-transform duration-500 ease-luxe"
                style={{ transform: `scale(${isZoomed ? ZOOM_SCALE : 1})`, transformOrigin: origin }}
              />
            </button>

            {hasMany && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/80 backdrop-blur-sm"
                >
                  <ChevronLeft className="size-5" strokeWidth={1.25} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/80 backdrop-blur-sm"
                >
                  <ChevronRight className="size-5" strokeWidth={1.25} />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
