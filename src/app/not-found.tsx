import type { Metadata } from "next";

import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="container-site flex flex-1 flex-col justify-center py-section">
        <p className="eyebrow text-mute">404</p>
        <h1 className="mt-6 max-w-3xl font-serif text-display font-light">This page was never made.</h1>
        <p className="mt-8 max-w-md text-lede text-charcoal">
          Not everything drawn deserves to be made. The page you were looking for does not exist, or has moved.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href="/">Return home</ButtonLink>
          <ButtonLink href="/shop" variant="outline">
            Discover the collection
          </ButtonLink>
        </div>
      </main>
    </>
  );
}
