import type { Metadata } from "next";

import { InfoPage } from "@/components/ui/info-page";
import { terms } from "@/data/policies";

export const metadata: Metadata = {
  title: "Terms of sale",
  description: "The terms that apply when you order from GREYMAN.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <InfoPage content={terms} />;
}
