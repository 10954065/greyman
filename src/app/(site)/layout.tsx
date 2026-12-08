import { SiteHeader } from "@/components/layout/site-header";

/** Standard shell: solid header for shop, product and editorial pages. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
    </>
  );
}
