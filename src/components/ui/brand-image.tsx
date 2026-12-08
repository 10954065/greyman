import Image from "next/image";

import type { ImageAsset } from "@/types/catalog";

type BrandImageProps = {
  image: ImageAsset;
  /** Responsive `sizes` hint; required so Next serves the right width. */
  sizes: string;
  /** Fill the nearest positioned parent (parent controls aspect ratio). */
  fill?: boolean;
  /** Preload and fetch eagerly. Use only for above-the-fold imagery. */
  priority?: boolean;
  quality?: 70 | 80 | 90;
  className?: string;
  /** Override the registry alt, e.g. "" for purely decorative use. */
  alt?: string;
};

/** next/image wrapper that reads dimensions and alt text from the registry. */
export function BrandImage({ image, sizes, fill = false, priority = false, quality = 80, className, alt }: BrandImageProps) {
  const altText = alt ?? image.alt;
  const common = {
    src: image.src,
    sizes,
    quality,
    className,
    ...(priority ? { preload: true, fetchPriority: "high" as const } : { loading: "lazy" as const }),
  };

  if (fill) {
    return <Image {...common} alt={altText} fill />;
  }
  return <Image {...common} alt={altText} width={image.width} height={image.height} />;
}
