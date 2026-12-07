import type { Metadata } from "next";
import Image from "next/image";
import { BadgeIndianRupee, Cpu, MapPinned, Wrench } from "lucide-react";
import FranchiseForm from "@/components/forms/FranchiseForm";
import Button from "@/components/ui/Button";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import JsonLd from "@/components/ui/JsonLd";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { StaggerItem } from "@/components/ui/StaggerContainer";
import { buildMetadata, pageSchema } from "@/lib/metadata";

const page = {
  title: "Start an EV Charging Station Business",
  description:
    "Own, operate and earn with Charge City: end-to-end support to start an EV charging station business in India, from site selection to software. Investment starts at ₹12 lakh.",
  path: "/start-an-ev-charging-station",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: [
    "start EV charging station",
    "EV charging franchise India",
    "EV charging business",
    "EV charging station investment",
  ],
});

const support = [
  { Icon: MapPinned, title: "Site selection", text: "We help you evaluate locations for demand, power availability and visibility." },
  { Icon: Wrench, title: "Installation", text: "Chargers supplied, installed and commissioned by our team." },
  { Icon: Cpu, title: "Software & app", text: "Your station goes live on the Charge City app with payments built in." },
  { Icon: BadgeIndianRupee, title: "Operations", text: "Monitoring, maintenance and support keep your daily involvement low." },
];

export default function StartChargingStationPage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <section className="relative overflow-hidden bg-cta-band pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 h-[560px] w-[560px] rounded-full bg-mint/25 blur-3xl"
        />
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-2">
          <FadeUpOnScroll>
            <p className="eyebrow text-mint">Own · Operate · Earn</p>
            <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Start your own EV charging station
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              End-to-end support to set up and run a charging business with minimal daily
              involvement. With our expertise and industry knowledge, your station is set up
              to perform from day one.
            </p>
            <div className="mt-8 inline-flex items-baseline gap-3 rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/15">
              <span className="text-sm text-white/70">Investment starts at</span>
              <span className="font-serif text-3xl font-extrabold text-mint">₹12,00,000</span>
            </div>
            <div className="mt-8">
              <Button href="#apply" variant="cta" size="lg">
                Get started
              </Button>
            </div>
          </FadeUpOnScroll>
          <FadeUpOnScroll delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/images/brand/sign-board.png"
                alt="Charge City charging station signage with CCS-2 DC and Type 2 AC chargers"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeUpOnScroll>
        </div>
      </section>

      <section className="section bg-warm-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="End-to-end support"
            title="We handle the hard parts"
            intro="From choosing the location to keeping chargers online, you get one partner for the whole business."
          />
          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {support.map(({ Icon, title, text }) => (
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

      <section id="apply" className="scroll-mt-20 bg-parchment py-20 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Join us in the rEVolution"
              title="Tell us about yourself"
              intro="Share a few details and our business team will call you to discuss locations, chargers and expected returns."
            />
            <div className="relative mt-10 hidden aspect-[3/4] overflow-hidden rounded-3xl lg:block">
              <Image
                src="/images/sites/assotech-2.jpg"
                alt="Electric SUV charging at a Charge City station"
                fill
                sizes="30vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-xl shadow-ink/5 ring-1 ring-stone/10 sm:p-10">
            <FranchiseForm />
          </div>
        </div>
      </section>
    </>
  );
}
