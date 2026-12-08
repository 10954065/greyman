import type { Metadata } from "next";

import { InfoPage } from "@/components/ui/info-page";
import { shipping } from "@/data/policies";

export const metadata: Metadata = {
  title: "Shipping",
  description: "How GREYMAN delivers across Ghana and internationally.",
  alternates: { canonical: "/shipping" },
};

export default function ShippingPage() {
  return <InfoPage content={shipping} />;
}
