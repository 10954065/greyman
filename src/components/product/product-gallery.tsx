"use client";

import { ZoomIn } from "lucide-react";
import { useState, type CSSProperties, type UIEvent } from "react";

import { BrandImage } from "@/components/ui/brand-image";
import type { ImageAsset } from "@/types/catalog";

import { ImageZoom } from "./image-zoom";

type ProductGalleryProps = {
  images: ImageAsset[];
  productName: string;
};

/**
 * One list, two layouts. Mobile: a swipeable snap carousel of 4:5 frames with
 * a position indicator. Desktop: an editorial stack, first frame full width,
 * the rest in pairs, each at its natural proportion so nothing is cropped.
 * Any frame opens the zoom view.
 */
export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = (event: UIEvent<HTMLUListElement>) => {
    const { scrollLeft, clientWidth } = event.currentTarget;
    setActiveSlide(Math.round(scrollLeft / clientWidth));
  };

  return (
    <div className="relative">
      <ul
        onScroll={handleScroll}
        aria-label={`${productName} images`}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible"
      >
        {images.map((image, index) => {
          const isWide = index === 0 || images.length === 2;
          const style = { "--ar": `${image.width} / ${image.height}` } as CSSProperties;
          return (
            <li key={image.src} className={`w-full shrink-0 snap-center ${isWide ? "lg:col-span-2" : ""}`}>
              <button
                type="button"
                onClick={() => setZoomIndex(index)}
                style={style}
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-paper lg:aspect-[var(--ar)] lg:cursor-zoom-in"
                aria-label={`Zoom image ${index + 1} of ${images.length}`}
              >
                <BrandImage
                  image={image}
                  fill
                  priority={index === 0}
                  quality={90}
                  sizes={isWide ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 28vw, 100vw"}
                  className="object-contain transition-transform duration-[1400ms] ease-luxe lg:object-cover lg:group-hover:scale-[1.02]"
                />
                <span className="absolute right-4 bottom-4 hidden size-10 items-center justify-center rounded-full bg-ivory/85 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100 lg:inline-flex">
                  <ZoomIn className="size-4" strokeWidth={1.25} aria-hidden="true" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {images.length > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center gap-1.5 lg:hidden" aria-hidden="true">
          {images.map((image, index) => (
            <span
              key={image.src}
              className={`h-px w-6 transition-colors duration-500 ${index === activeSlide ? "bg-ink" : "bg-ink/20"}`}
            />
          ))}
        </div>
      )}

      <ImageZoom
        images={images}
        index={zoomIndex}
        onIndexChange={setZoomIndex}
        onClose={() => setZoomIndex(null)}
        productName={productName}
      />
    </div>
  );
}
