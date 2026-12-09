import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { Providers } from "@/components/layout/providers";
import { ScrollJumpButton } from "@/components/layout/scroll-jump-button";
import { SiteFooter } from "@/components/layout/site-footer";
import { images } from "@/data/images";
import { site } from "@/data/site";

import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "GREYMAN | The New Luxury",
    template: "%s | GREYMAN",
  },
  description: site.description,
  applicationName: "GREYMAN",
  keywords: ["Greyman", "Greyman Luxury", "leather slides", "Accra", "African luxury", "quiet luxury", "Ghana fashion"],
  openGraph: {
    type: "website",
    siteName: "GREYMAN",
    title: "GREYMAN | The New Luxury",
    description: site.description,
    locale: "en_GH",
    images: [{ url: images.atriumCampaign.src, width: 1200, height: 1600, alt: images.atriumCampaign.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GREYMAN | The New Luxury",
    description: site.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f2",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] bg-ink px-4 py-3 eyebrow text-ivory focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <Providers>
          <div className="flex flex-1 flex-col">{children}</div>
          <SiteFooter />
          <ScrollJumpButton />
        </Providers>
      </body>
    </html>
  );
}
