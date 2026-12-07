import type { Metadata } from "next";
import LegalDocument, { type LegalContent } from "@/components/sections/LegalDocument";
import JsonLd from "@/components/ui/JsonLd";
import { buildMetadata, pageSchema } from "@/lib/metadata";
import content from "@/content/legal/refund-policy.json";

const page = {
  title: "Refund Policy",
  description: "Charge City's policy on wallet refunds, booking cancellations and payouts for charge point operators.",
  path: "/refund-policy",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: ["Charge City refund policy"],
});

export default function RefundPolicyPage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <LegalDocument content={content as LegalContent} />
    </>
  );
}
