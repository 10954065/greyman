import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

import { BrandImage } from "@/components/ui/brand-image";
import { PageHeader } from "@/components/ui/page-header";
import { images } from "@/data/images";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach the GREYMAN atelier in Accra for orders, sizing and client care.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pb-section">
      <PageHeader
        eyebrow="Client care"
        title="We would be glad to hear from you."
        lede="For sizing advice, orders or private appointments, reach the atelier directly."
      />
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-x-10">
        <dl className="divide-y divide-line border-t border-line lg:col-span-6">
          <div className="grid gap-3 py-8 sm:grid-cols-[10rem_1fr]">
            <dt className="eyebrow">Instagram</dt>
            <dd>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw inline-flex items-center gap-1 pb-0.5 text-lede"
              >
                {site.instagramHandle} <ArrowUpRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
              </a>
              <p className="mt-2 text-body text-mute">The quickest way to reach the atelier today.</p>
            </dd>
          </div>
          <div className="grid gap-3 py-8 sm:grid-cols-[10rem_1fr]">
            <dt className="eyebrow">Atelier</dt>
            <dd className="text-lede">
              Accra, Ghana
              <p className="mt-2 text-body text-mute">{site.coordinates}</p>
            </dd>
          </div>
          <div className="grid gap-3 py-8 sm:grid-cols-[10rem_1fr]">
            <dt className="eyebrow">Email &amp; phone</dt>
            <dd className="text-body text-charcoal">Dedicated client-care contacts will be published here at launch.</dd>
          </div>
        </dl>
        <div className="relative aspect-4/5 overflow-hidden bg-paper lg:col-span-5 lg:col-start-8">
          <BrandImage image={images.scriptTeeBlackGallery} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </div>
    </div>
  );
}
