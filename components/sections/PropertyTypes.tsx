import Link from "next/link";
import { ArrowRight, Building2, Home, ShoppingBag, Truck, Route } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { StaggerItem } from "@/components/ui/StaggerContainer";

const types = [
  {
    Icon: Home,
    title: "Residential Societies",
    text: "Shared chargers in common parking, with subscription or pay-as-you-go access for residents.",
    href: "/solutions/residential",
  },
  {
    Icon: ShoppingBag,
    title: "Malls & Retail",
    text: "Attract EV-driving shoppers who charge while they shop, with easy in-app payment.",
    href: "/solutions/commercial",
  },
  {
    Icon: Building2,
    title: "Office Buildings",
    text: "Let employees and visitors charge while they work, with access control and billing built in.",
    href: "/solutions/commercial",
  },
  {
    Icon: Truck,
    title: "EV Fleets",
    text: "Depot charging that keeps delivery and ride-hailing fleets moving, with smart scheduling.",
    href: "/solutions/fleet",
  },
  {
    Icon: Route,
    title: "Highway Stops",
    text: "DC fast charging for long-distance travellers at fuel stations, dhabas and rest stops.",
    href: "/solutions/commercial",
  },
];

export default function PropertyTypes() {
  return (
    <section className="section bg-parchment">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Who we serve"
            title="Charging built for every kind of property"
          />
          <Link
            href="/solutions/charging-as-a-service"
            className="inline-flex items-center gap-2 text-sm font-semibold text-mint-dark hover:underline"
          >
            No capital investment with Charging-as-a-Service
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {types.map(({ Icon, title, text, href }) => (
            <StaggerItem key={title}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-stone/10 transition-all hover:-translate-y-1 hover:ring-mint"
              >
                <span className="w-fit rounded-2xl bg-mint-pale p-3 text-mint-dark transition-colors group-hover:bg-mint group-hover:text-ink">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-base font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{text}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export { PropertyTypes };
