import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import Solutions from "@/components/sections/Solutions";
import Stats from "@/components/sections/Stats";
import PropertyTypes from "@/components/sections/PropertyTypes";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyChargeCity from "@/components/sections/WhyChargeCity";
import Testimonials from "@/components/sections/Testimonials";
import CtaBand from "@/components/sections/CtaBand";
import JsonLd from "@/components/ui/JsonLd";
import { buildMetadata, pageSchema } from "@/lib/metadata";

const page = {
  title: "Charge City | Smart EV Charging Equipment & Software in India",
  description:
    "Charge City delivers EV chargers, a charging app and AI-enabled charging management software to individuals, businesses and fleets across India. Start, charge, pay.",
  path: "/",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: [
    "EV charging solutions India",
    "EV charging station",
    "AC DC EV charger",
    "EV charging app",
    "charging management software",
    "charging-as-a-service",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <Hero />
      <Partners />
      <Solutions />
      <Stats />
      <PropertyTypes />
      <HowItWorks />
      <WhyChargeCity />
      <Testimonials />
      <CtaBand />
    </>
  );
}
