import type { Metadata } from "next";
import LegalDocument, { type LegalContent } from "@/components/sections/LegalDocument";
import JsonLd from "@/components/ui/JsonLd";
import { buildMetadata, pageSchema } from "@/lib/metadata";
import content from "@/content/legal/privacy-policy.json";

const page = {
  title: "Privacy Policy",
  description: "How Charge City (Coulomb EV Solutions Pvt Ltd) collects, uses and protects your personal information on our website and mobile app.",
  path: "/privacy-policy",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: ["Charge City privacy policy"],
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <LegalDocument content={content as LegalContent} />
    </>
  );
}
