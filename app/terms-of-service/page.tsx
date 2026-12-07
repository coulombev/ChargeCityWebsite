import type { Metadata } from "next";
import LegalDocument, { type LegalContent } from "@/components/sections/LegalDocument";
import JsonLd from "@/components/ui/JsonLd";
import { buildMetadata, pageSchema } from "@/lib/metadata";
import content from "@/content/legal/terms-of-service.json";

const page = {
  title: "Terms of Service",
  description: "The terms that govern your use of the Charge City website, app and services.",
  path: "/terms-of-service",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: ["Charge City terms of service"],
});

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <LegalDocument content={content as LegalContent} />
    </>
  );
}
