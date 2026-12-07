import type { Metadata } from "next";
import { site } from "./site";

const OG_IMAGE = "/images/og-image.jpg";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

const baseKeywords = [
  "EV charging",
  "EV chargers India",
  "electric vehicle charging",
  "Charge City",
];

/** Builds the full metadata object every page must export. */
export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetaInput): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    keywords: [...keywords, ...baseKeywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images: [
        { url: OG_IMAGE, width: 1200, height: 630, alt: `${site.name}` },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}

export const organizationSchema = {
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/images/brand/logo-alt.png`,
  email: site.email,
  telephone: site.phone,
  foundingDate: site.founded,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  sameAs: Object.values(site.social),
};

/** Organization + WebPage graph for a page's JSON-LD block. */
export function pageSchema({
  title,
  description,
  path,
}: Pick<PageMetaInput, "title" | "description" | "path">) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema,
      {
        "@type": "WebPage",
        "@id": `${site.url}${path}#webpage`,
        url: `${site.url}${path}`,
        name: title,
        description,
        inLanguage: "en-IN",
        isPartOf: { "@type": "WebSite", url: site.url, name: site.name },
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };
}
