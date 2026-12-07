import type { Metadata } from "next";
import { CalendarClock, IndianRupee, Users } from "lucide-react";
import CtaBand from "@/components/sections/CtaBand";
import SolutionDetail from "@/components/sections/SolutionDetail";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { buildMetadata, pageSchema } from "@/lib/metadata";

const page = {
  title: "EV Charging for Residential Societies",
  description:
    "Shared EV charging for apartments and residential societies, with subscription or pay-as-you-go access, scheduling, and no capital investment through Charging-as-a-Service.",
  path: "/solutions/residential",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: ["society EV charging", "apartment EV charger", "RWA EV charging", "residential EV charging India"],
});

export default function ResidentialPage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <PageHero
        eyebrow="Solutions · Residential"
        title="EV charging for residential societies"
        intro="We install chargers in common parking areas so every resident can charge at home — billed fairly, managed for you."
        actions={
          <Button
            href={`/contact?product=${encodeURIComponent("Host a Charging Station (Charging-as-a-Service)")}`}
            variant="cta"
            size="lg"
          >
            Get chargers for your society
          </Button>
        }
        image={{
          src: "/images/sites/faridabad.jpg",
          alt: "Charge City charger installed at an RWA building in Faridabad",
          width: 1024,
          height: 1024,
        }}
      />
      <SolutionDetail
        benefitsTitle="Home charging, without the hassle for your RWA"
        benefits={[
          {
            Icon: IndianRupee,
            title: "No capital investment",
            text: "With Charging-as-a-Service we fund, install and maintain the chargers.",
          },
          {
            Icon: Users,
            title: "Fair, flexible access",
            text: "Residents pay by subscription or pay-as-you-go — each user pays only for what they use.",
          },
          {
            Icon: CalendarClock,
            title: "Scheduling & reservations",
            text: "Residents can book a slot in the app so a charger is free when they need it.",
          },
        ]}
        includedTitle="A complete service for your society"
        included={[
          "Site survey and electrical load assessment",
          "Smart AC chargers with dynamic load management",
          "App-based access, payments and billing for residents",
          "Monitoring, maintenance and customer support",
        ]}
        image={{
          src: "/images/sites/select-citywalk.jpg",
          alt: "Wall-mounted Charge City chargers in a parking area",
          width: 1357,
          height: 1143,
        }}
        related={[
          { label: "How Charging-as-a-Service works", href: "/solutions/charging-as-a-service" },
          { label: "Home AC chargers", href: "/products/ev-chargers#ac" },
        ]}
      />
      <CtaBand
        eyebrow="Talk to us"
        title="Bring EV charging to your society"
        text="Share a few details and we'll arrange a free site survey."
        primary={{ label: "Request a site survey", href: "/contact" }}
        secondary={{ label: "Call 1800-843-6467", href: "tel:18008436467" }}
      />
    </>
  );
}
