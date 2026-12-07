import { CreditCard, Leaf, Repeat, FileBarChart } from "lucide-react";
import ProductImageCard from "@/components/product/ProductImageCard";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { StaggerItem } from "@/components/ui/StaggerContainer";
import { chargers } from "@/lib/products";
import InteractiveCharger from "./InteractiveCharger";

const benefits = [
  {
    Icon: Repeat,
    title: "Flexible charging options",
    text: "Pay-per-use and subscription models for individual owners and businesses.",
  },
  {
    Icon: Leaf,
    title: "Sustainable solutions",
    text: "Energy-efficient stations that use renewable energy wherever possible.",
  },
  {
    Icon: CreditCard,
    title: "Secure payments",
    text: "Protected, seamless transactions through the Charge City app and platform.",
  },
  {
    Icon: FileBarChart,
    title: "Customised reporting",
    text: "Track usage, energy consumption and revenue to optimise your infrastructure.",
  },
];

export default function EvChargersContent() {
  const ac = chargers.filter((c) => c.type === "AC");
  const dc = chargers.filter((c) => c.type === "DC");
  return (
    <>
      <section id="ac" className="section scroll-mt-20 bg-warm-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="AC EV chargers"
            title="Smart AC chargers for homes and businesses"
            intro="7.2 kW and 22 kW Type-2 wallboxes, built in India — ideal for overnight home charging, workplaces and residential societies."
          />
          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
            {ac.map((c) => (
              <StaggerItem key={c.id}>
                <ProductImageCard charger={c} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-page">
          <SectionHeading
            eyebrow="Explore a DC fast charger"
            title="Built for busy public sites"
            intro="Tap the markers to see what makes our DC fast chargers reliable and easy to use."
          />
          <div className="mt-12">
            <InteractiveCharger />
          </div>
        </div>
      </section>

      <section id="dc" className="section scroll-mt-20 bg-warm-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="DC EV chargers"
            title="DC fast chargers from 30 kW to 200 kW"
            intro="CCS-2 fast chargers with single or dual guns for highways, fleet depots, malls and public charging hubs."
          />
          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
            {dc.map((c) => (
              <StaggerItem key={c.id}>
                <ProductImageCard charger={c} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-warm-white pb-20 sm:pb-28">
        <div className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ Icon, title, text }, i) => (
            <FadeUpOnScroll key={title} delay={i * 0.05}>
              <Icon className="h-6 w-6 text-mint-dark" aria-hidden />
              <h3 className="mt-3 text-base font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone">{text}</p>
            </FadeUpOnScroll>
          ))}
        </div>
      </section>
    </>
  );
}

export { EvChargersContent };
