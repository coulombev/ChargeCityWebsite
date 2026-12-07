import type { Metadata } from "next";
import { Building2, ShoppingBag, Route } from "lucide-react";
import CtaBand from "@/components/sections/CtaBand";
import SolutionDetail from "@/components/sections/SolutionDetail";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { buildMetadata, pageSchema } from "@/lib/metadata";

const page = {
  title: "Commercial EV Charging for Malls, Offices & Highways",
  description:
    "EV charging for malls, office buildings, hotels and highway stops. AC and DC chargers with payments, access control and monitoring — or zero capex with Charging-as-a-Service.",
  path: "/solutions/commercial",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: ["mall EV charging", "office EV charging", "highway EV charging station", "commercial EV charger India"],
});

export default function CommercialPage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <PageHero
        eyebrow="Solutions · Commercial"
        title="EV charging for malls, offices and highway stops"
        intro="Give customers, employees and travellers a reason to choose you — with reliable charging that runs itself."
        actions={
          <Button
            href={`/contact?product=${encodeURIComponent("Host a Charging Station (Charging-as-a-Service)")}`}
            variant="cta"
            size="lg"
          >
            Talk to our team
          </Button>
        }
        image={{
          src: "/images/sites/select-citywalk.jpg",
          alt: "Charge City chargers at Select CITYWALK mall, Saket",
          width: 1357,
          height: 1143,
        }}
      />
      <SolutionDetail
        benefitsTitle="Charging that works for your business"
        benefits={[
          {
            Icon: ShoppingBag,
            title: "Malls & retail",
            text: "Attract EV-driving shoppers who stay longer while their car charges, with easy in-app payment.",
          },
          {
            Icon: Building2,
            title: "Office buildings",
            text: "Employees charge while they work; access control and billing are handled from one platform.",
          },
          {
            Icon: Route,
            title: "Highway stops",
            text: "DC fast chargers get long-distance travellers back on the road in minutes, not hours.",
          },
        ]}
        includedTitle="From planning to payments"
        included={[
          "Site assessment and charger planning",
          "AC and DC chargers sized to your traffic",
          "Well-lit, accessible placement and signage",
          "Payments, reservations and access control in the app",
          "Remote monitoring, maintenance and support",
        ]}
        image={{
          src: "/images/sites/assotech.jpeg",
          alt: "EV charger installed at Assotech Business Cresterra, Noida",
          width: 1156,
          height: 1252,
        }}
        related={[
          { label: "Charging-as-a-Service", href: "/solutions/charging-as-a-service" },
          { label: "DC fast chargers", href: "/products/ev-chargers#dc" },
        ]}
      />
      <CtaBand
        eyebrow="Zero capex option"
        title="Host a Charge City station at your property"
        text="We install and operate the chargers; you get happier visitors and a share of the value."
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "How it works", href: "/solutions/charging-as-a-service" }}
      />
    </>
  );
}
