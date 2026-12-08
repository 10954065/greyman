import type { Metadata } from "next";

import { BrandImage } from "@/components/ui/brand-image";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { images } from "@/data/images";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our philosophy",
  description:
    "Made slowly. Made imperfectly. Made by a human. The story, scrapbook and craft behind GREYMAN, a vision of African excellence from Accra.",
  alternates: { canonical: "/philosophy" },
};

/** The Aura's journey, in the order Greyman describes it. */
const PROCESS = ["Ideation", "Colour matching", "Leather sourcing", "Cutting", "Glueing", "Putting every piece together"];

const CARE = [
  {
    image: images.suedeCare,
    title: "Suede",
    steps: [
      "Keep it away from excess moisture and oils.",
      "Clean marks gently with a soft brush.",
      "Allow to air dry, away from direct heat.",
    ],
  },
  {
    image: images.leatherCare,
    title: "Leather",
    steps: ["Avoid water and oils.", "Spot clean gently.", "Air dry naturally.", "Store in the dust bag."],
  },
];

export default function PhilosophyPage() {
  return (
    <div>
      {/* Opening */}
      <section className="container-site grid gap-12 pt-12 pb-section lg:grid-cols-12 lg:gap-x-10 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="eyebrow text-mute">Our philosophy</p>
          <h1 className="mt-6 font-serif text-[clamp(2.6rem,0.9rem+5vw,6.25rem)] leading-[0.98] font-light tracking-[-0.015em]">
            <span className="block">Made slowly.</span>
            <span className="block">Made imperfectly.</span>
            <span className="block">Made by a human.</span>
          </h1>
          <p className="mt-10 max-w-lg text-lede text-charcoal">
            The new luxury is not louder. It is slower, more personal and more honest about the hands that made it.
          </p>
        </div>
        <div className="relative aspect-4/5 overflow-hidden bg-paper lg:col-span-4 lg:col-start-9 lg:mt-24">
          <BrandImage image={images.madeByAHuman} fill priority sizes="(min-width: 1024px) 32vw, 100vw" className="object-cover" />
        </div>
      </section>

      {/* Origin */}
      <section aria-labelledby="origin-title" className="bg-ink py-section text-ivory">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-ivory/60">{site.coordinates}</p>
            <h2 id="origin-title" className="mt-6 font-serif text-headline font-light">
              A vision of African excellence.
            </h2>
          </Reveal>
          <Reveal className="space-y-6 text-lede text-ivory/80 lg:col-span-5 lg:col-start-8" delay={0.1}>
            <p>
              GREYMAN begins in Accra and looks outward, to the world. A house built on the belief that excellence made
              here deserves to be seen everywhere.
            </p>
            <p>
              The best pieces carry something beyond their form: the thought, the craft and the intention behind them.
              They bring character to a space, warmth to a room, and a story that only grows with time.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Scrapbook */}
      <section aria-labelledby="scrapbook-title" className="py-section">
        <div className="container-site">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
            <div className="lg:col-span-6">
              <p className="eyebrow text-mute">The scrapbook</p>
              <h2 id="scrapbook-title" className="mt-5 font-serif text-headline font-light">
                Not everything drawn deserves to be made.
              </h2>
            </div>
            <p className="max-w-md text-body text-charcoal lg:col-span-4 lg:col-start-9">
              The sketch process removes excess and weak ideas. What remains is intentional, measured, and ready to exist
              in leather.
            </p>
          </Reveal>
          <div className="mt-16 grid gap-4 sm:grid-cols-3 lg:gap-6">
            {[images.scrapbookPencil, images.scrapbookStudies, images.scrapbookVerde].map((image, index) => (
              <Reveal key={image.src} delay={index * 0.1} className={index === 1 ? "sm:mt-16" : ""}>
                <div className="relative aspect-square overflow-hidden bg-paper">
                  <BrandImage image={image} fill sizes="(min-width: 640px) 32vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="border-t border-line py-section">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-mute">The making of the Aura</p>
            <h2 id="process-title" className="mt-5 font-serif text-headline font-light">
              The hours unseen.
            </h2>
            <p className="mt-8 max-w-md text-lede text-charcoal">
              The details that matter. The mark of the maker. Every Aura passes through the same deliberate sequence.
            </p>
          </Reveal>
          <ol className="lg:col-span-6 lg:col-start-7">
            {PROCESS.map((step, index) => (
              <Reveal as="li" key={step} delay={index * 0.05} className="flex items-baseline gap-8 border-b border-line py-6">
                <span className="w-8 shrink-0 text-label tabular-nums text-mute">0{index + 1}</span>
                <span className="font-serif text-title font-light">{step}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Founder */}
      <section aria-label="From the founder" className="grain py-section">
        <Reveal className="container-site max-w-4xl text-center">
          <blockquote>
            <p className="font-serif text-title font-light italic leading-snug text-balance sm:text-headline">
              &ldquo;Funny how a piece of clothing can remind you of how far you&rsquo;ve come, and how much is still
              ahead.&rdquo;
            </p>
            <footer className="mt-8 eyebrow text-mute">The founder, on two years of Greyman</footer>
          </blockquote>
        </Reveal>
      </section>

      {/* Care */}
      <section aria-labelledby="care-title" className="border-t border-line py-section">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow text-mute">Care</p>
            <h2 id="care-title" className="mt-5 max-w-2xl font-serif text-headline font-light">
              Good pieces deserve good care.
            </h2>
            <p className="mt-6 max-w-xl text-body text-charcoal">
              The life of a piece doesn&rsquo;t end when it leaves our hands. How you care for it becomes part of its
              story.
            </p>
          </Reveal>
          <div className="mt-16 grid gap-14 md:grid-cols-2 lg:gap-x-10">
            {CARE.map((care) => (
              <Reveal key={care.title} className="grid gap-6 sm:grid-cols-2">
                <div className="relative aspect-square overflow-hidden bg-paper">
                  <BrandImage image={care.image} fill sizes="(min-width: 768px) 24vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <h3 className="font-serif text-title font-light">{care.title}</h3>
                  <ul className="mt-5 space-y-3 text-body text-charcoal">
                    {care.steps.map((step) => (
                      <li key={step} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.75em] block h-px w-3 shrink-0 bg-mute" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="border-t border-line py-section">
        <Reveal className="container-site flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-3xl font-serif text-headline font-light">
            Luxury, without the noise. <em>The new luxury.</em>
          </p>
          <ButtonLink href="/shop">Discover the collection</ButtonLink>
        </Reveal>
      </section>
    </div>
  );
}
