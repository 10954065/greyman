import { SiteHeader } from "@/components/layout/site-header";

/** Homepage shell: the header floats over the full-bleed campaign hero. */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader overlay />
      <main id="main" className="flex-1">
        {children}
      </main>
    </>
  );
}
