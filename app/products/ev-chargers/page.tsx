import type { Metadata } from "next";
import CtaBand from "@/components/sections/CtaBand";
import EvChargersContent from "@/components/sections/EvChargersContent";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { buildMetadata, pageSchema } from "@/lib/metadata";

const page = {
  title: "EV Chargers — AC & DC Charging Stations",
  description:
    "Robust, reliable and affordable AC (7.2–22 kW) and DC fast (30–200 kW) EV chargers from Brightblu, Tellus and Exicom, OCPP-compliant and backed by Charge City.",
  path: "/products/ev-chargers",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: [
    "AC EV charger",
    "DC fast charger",
    "home EV charger India",
    "22 kW charger",
    "CCS-2 charger",
    "Brightblu Jolt",
    "Exicom charger",
  ],
});

export default function EvChargersPage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <PageHero
        eyebrow="Products · EV Chargers"
        title="Smart EV chargers for every kind of site"
        intro="Robust, reliable and affordable AC and DC chargers, integrated with advanced technology for efficient and fast charging — and managed from the Charge City platform."
        actions={
          <>
            <Button href="#ac" variant="cta" size="lg">
              AC chargers
            </Button>
            <Button href="#dc" variant="ghost" size="lg">
              DC fast chargers
            </Button>
          </>
        }
        image={{
          src: "/images/sites/faridabad.jpg",
          alt: "Charge City AC charger installed at an RWA building in Sector 15A, Faridabad",
          width: 1024,
          height: 1024,
        }}
      />
      <EvChargersContent />
      <CtaBand
        eyebrow="Not sure which charger fits?"
        title="Get a recommendation and a quote"
        text="Tell us about your site and vehicles and our team will suggest the right chargers, power setup and software plan."
        primary={{ label: "Request a quote", href: "/contact" }}
        secondary={{ label: "Charging-as-a-Service", href: "/solutions/charging-as-a-service" }}
      />
    </>
  );
}
