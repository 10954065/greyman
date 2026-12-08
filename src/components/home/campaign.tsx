import { BrandImage } from "@/components/ui/brand-image";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { images } from "@/data/images";

export function Campaign() {
  return (
    <section aria-labelledby="campaign-title" className="grain overflow-hidden py-[var(--spacing-section)]">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-x-10">
        <Reveal className="relative lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden">
            <BrandImage
              image={images.whiteTeeMonochrome}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          {/* A second frame overlaps the first for depth, like a printed spread. */}
          <div className="absolute -right-4 -bottom-12 hidden aspect-[4/5] w-[38%] overflow-hidden border-[10px] border-ivory shadow-[0_30px_60px_-30px_rgba(17,17,17,0.35)] sm:block lg:-right-16">
            <BrandImage
              image={images.windowPlaces}
              fill
              sizes="(min-width: 1024px) 22vw, 38vw"
              className="object-cover grayscale"
            />
          </div>
        </Reveal>

        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.15}>
          <p className="eyebrow text-mute">The world of Greyman</p>
          <h2 id="campaign-title" className="mt-6 font-serif text-headline font-light text-balance">
            Luxury, without the noise.
          </h2>
          <p className="mt-8 text-lede text-charcoal">
            Concrete, nature, places. A way of dressing that brings character to a space, warmth to a room, and a
            story that only grows with time.
          </p>
          <ButtonLink href="/philosophy" variant="outline" className="mt-12">
            Explore the world of Greyman
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
