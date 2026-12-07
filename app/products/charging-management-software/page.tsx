import type { Metadata } from "next";
import Image from "next/image";
import {
  Activity,
  BarChart3,
  Bell,
  BrainCircuit,
  Car,
  FileBarChart,
  Gauge,
  Headset,
  IndianRupee,
  KeyRound,
  MapPin,
  Network,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import CtaBand from "@/components/sections/CtaBand";
import Button from "@/components/ui/Button";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { StaggerItem } from "@/components/ui/StaggerContainer";
import { buildMetadata, pageSchema } from "@/lib/metadata";

const page = {
  title: "EV Charging Management Software (CMS)",
  description:
    "AI-enabled, OCPP and OCPI compliant charging management software for CPOs and fleets: monitoring, pricing, load balancing, analytics and customised reporting.",
  path: "/products/charging-management-software",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: [
    "EV charging management software",
    "OCPP software",
    "CPO software India",
    "charge point management system",
    "EV fleet charging software",
  ],
});

const features = [
  { Icon: Network, title: "OCPP & OCPI compliant", text: "Works with any OCPP 1.6J charger and roams across networks." },
  { Icon: MapPin, title: "Location management", text: "Organise chargers by site, with hours, amenities and photos." },
  { Icon: KeyRound, title: "Access control", text: "Public, private or member-only chargers with RFID and app access." },
  { Icon: Bell, title: "Push notifications & alerts", text: "Instant alerts for faults, session events and offline chargers." },
  { Icon: IndianRupee, title: "Set pricing", text: "Per-kWh, per-minute or time-of-day tariffs, set per site." },
  { Icon: Activity, title: "Monitoring & diagnostics", text: "Live charger status, logs and remote resets to cut downtime." },
  { Icon: TrendingUp, title: "Revenue optimisation", text: "See utilisation and earnings to price and place chargers better." },
  { Icon: FileBarChart, title: "Customised reporting", text: "Track usage, energy and revenue with exportable reports." },
  { Icon: Car, title: "Vehicle management", text: "Assign fleet vehicles and drivers, and track their charging." },
  { Icon: Gauge, title: "Load balancing", text: "Share available power across chargers without overloading the site." },
  { Icon: BarChart3, title: "Analytics dashboard", text: "Every key metric for your network on a single screen." },
  { Icon: BrainCircuit, title: "Power of AI", text: "Predictive analytics to optimise sessions and flag faults early." },
  { Icon: ShieldCheck, title: "Assured security", text: "Secure payments and data handling for operators and drivers." },
  { Icon: Headset, title: "User support", text: "Help for your drivers and your team whenever they need it." },
];

export default function ChargingManagementSoftwarePage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <PageHero
        eyebrow="Products · Software"
        title="Charging management software, powered by AI"
        intro="Track charging usage, energy consumption and revenue, and minimise downtime across your network — with insights from artificial intelligence."
        actions={
          <>
            <Button
              href={`/contact?product=${encodeURIComponent("EV Charging App and Software")}`}
              variant="cta"
              size="lg"
            >
              Book a demo
            </Button>
            <Button href="https://portal.chargecity.co/" variant="ghost" size="lg">
              Operator login
            </Button>
          </>
        }
      />

      <section className="bg-parchment pb-20">
        <div className="container-page">
          <FadeUpOnScroll>
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-ink/15 ring-1 ring-stone/10">
              <Image
                src="/images/products/dashboard.jpg"
                alt="Charge City operator dashboard showing sessions, energy and revenue"
                width={1600}
                height={900}
                sizes="(min-width: 1280px) 80rem, 100vw"
                className="w-full"
              />
            </div>
          </FadeUpOnScroll>
        </div>
      </section>

      <section className="section bg-warm-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Features"
            title="Everything you need to run a charging network"
            intro="Built for charge point operators, fleets and businesses of every size."
          />
          <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {features.map(({ Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-3xl bg-parchment p-6 ring-1 ring-stone/10">
                  <span className="inline-flex rounded-2xl bg-mint-pale p-3 text-mint-dark">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-base font-bold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaBand
        eyebrow="See it in action"
        title="Get a walkthrough of the platform"
        text="We'll show you how operators and fleets use Charge City to run their chargers, and set you up with a trial."
        primary={{ label: "Book a demo", href: "/contact" }}
        secondary={{ label: "See our chargers", href: "/products/ev-chargers" }}
      />
    </>
  );
}
