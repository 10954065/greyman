import type { Metadata } from "next";

import { InfoPage } from "@/components/ui/info-page";
import { returns } from "@/data/policies";

export const metadata: Metadata = {
  title: "Returns & exchanges",
  description: "Exchanges and returns for GREYMAN pieces.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return <InfoPage content={returns} />;
}
