import type { Metadata } from "next";

import { InfoPage } from "@/components/ui/info-page";
import { privacy } from "@/data/policies";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What information GREYMAN collects and how it is used.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <InfoPage content={privacy} />;
}
