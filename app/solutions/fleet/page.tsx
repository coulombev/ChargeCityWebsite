import type { Metadata } from "next";
import { BarChart3, CalendarClock, Zap } from "lucide-react";
import CtaBand from "@/components/sections/CtaBand";
import SolutionDetail from "@/components/sections/SolutionDetail";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { buildMetadata, pageSchema } from "@/lib/metadata";

const page = {
  title: "EV Fleet Charging Solutions",
  description:
    "Depot charging for EV fleets: AC and DC chargers, smart scheduling, vehicle management and live monitoring, with no capital investment through Charging-as-a-Service.",
  path: "/solutions/fleet",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: ["EV fleet charging", "depot charging India", "fleet charging software", "electric fleet chargers"],
});

export default function FleetPage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <PageHero
        eyebrow="Solutions · EV Fleets"
        title="Charging that keeps your fleet moving"
        intro="Centralised, scalable charging at your depot — with software that schedules sessions, tracks vehicles and keeps costs in check."
        actions={
          <Button href={`/contact?product=${encodeURIComponent("EV Charging App and Software")}`} variant="cta" size="lg">
            Plan fleet charging
          </Button>
        }
        image={{
          src: "/images/sites/fleet.jpg",
          alt: "Electric fleet cars parked at a Charge City charging depot",
          width: 1555,
          height: 1600,
        }}
      />
      <SolutionDetail
        benefitsTitle="Built around fleet operations"
        benefits={[
          {
            Icon: Zap,
            title: "Charge many vehicles at once",
            text: "Chargers placed at your depot charge multiple vehicles simultaneously, quickly and efficiently.",
          },
          {
            Icon: CalendarClock,
            title: "Optimised schedules",
            text: "Plan charging around shifts and tariffs so every vehicle is ready when it's needed.",
          },
          {
            Icon: BarChart3,
            title: "Full visibility",
            text: "Monitor activity, energy use and costs per vehicle from one dashboard.",
          },
        ]}
        includedTitle="Everything your depot needs"
        included={[
          "AC and DC chargers sized to your fleet",
          "Load balancing to stay within your power supply",
          "Vehicle and driver management in the platform",
          "Usage, energy and cost reports",
          "Monitoring and maintenance with minimal downtime",
        ]}
        image={{
          src: "/images/sites/assotech-2.jpg",
          alt: "Electric SUV charging at a Charge City DC charging station",
          width: 1200,
          height: 1600,
        }}
        related={[
          { label: "Charging management software", href: "/products/charging-management-software" },
          { label: "Charging-as-a-Service", href: "/solutions/charging-as-a-service" },
        ]}
      />
      <CtaBand
        eyebrow="Electrify your fleet"
        title="Let's plan your depot charging"
        text="Tell us about your vehicles and routes and we'll design the right setup."
        primary={{ label: "Contact our fleet team", href: "/contact" }}
        secondary={{ label: "See DC chargers", href: "/products/ev-chargers#dc" }}
      />
    </>
  );
}
