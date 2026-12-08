import { Campaign } from "@/components/home/campaign";
import { CollectionsShowcase } from "@/components/home/collections-showcase";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import { Manifesto } from "@/components/home/manifesto";
import { Newsletter } from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CollectionsShowcase />
      <FeaturedProducts />
      <Manifesto />
      <Campaign />
      <Newsletter />
    </>
  );
}
