import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Cpu, PlugZap, Wrench } from "lucide-react";
import MilestoneTimeline from "@/components/MilestoneTimeline";
import CtaBand from "@/components/sections/CtaBand";
import Partners from "@/components/sections/Partners";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { StaggerItem } from "@/components/ui/StaggerContainer";
import { buildMetadata, pageSchema } from "@/lib/metadata";

const page = {
  title: "About Charge City",
  description:
    "Charge City (Coulomb EV Solutions Pvt Ltd) is an integrated EV charging distributor, network operator and software provider founded in 2019, making EV charging accessible across India.",
  path: "/about",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: ["about Charge City", "Coulomb EV Solutions", "EV charging company India", "EV charging network operator"],
});

const services = [
  { Icon: PlugZap, title: "Installation", text: "Supply and installation of AC and DC chargers at homes, businesses and public sites." },
  { Icon: Wrench, title: "Maintenance", text: "Proactive monitoring and maintenance that keeps chargers online." },
  { Icon: Building2, title: "Network operation", text: "We run public charging for societies, malls, offices and fleets." },
  { Icon: Cpu, title: "Software", text: "Apps and cloud tools to monitor and optimise charging infrastructure." },
];

const milestones = [
  {
    year: "2019",
    title: "Charge City is founded",
    text: "Founded with a vision to make electric vehicle charging accessible and convenient for all, our team set out to build charging solutions that work for drivers and businesses alike.",
  },
  {
    year: "2021",
    title: "First charging station installed",
    text: "We installed our first charging station in New Delhi — the start of our journey to make EV charging more accessible than ever before.",
  },
  {
    year: "Today",
    title: "A growing network",
    text: "More than 15,000 charging sessions and 1,50,000 units of energy delivered to over 1,000 customers, with partners across malls, offices, societies and fleets.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <PageHero
        eyebrow="About us"
        title="Leading the way in electric vehicle charging"
        intro="As an integrated EV charging distributor, network operator and software solutions provider, our mission is to provide convenient, accessible charging that powers the future of transportation — and a cleaner world for generations to come."
        image={{
          src: "/images/sites/select-citywalk.jpg",
          alt: "Charge City chargers at Select CITYWALK, New Delhi",
          width: 1357,
          height: 1143,
        }}
      />

      <section className="section bg-warm-white">
        <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="What we do"
            title="A complete suite of EV charging services"
            intro="We serve individuals, businesses and municipalities with reliable, cost-effective solutions that make the switch to electric easy."
          />
          <StaggerContainer className="grid gap-4 sm:grid-cols-2">
            {services.map(({ Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-3xl bg-parchment p-6 ring-1 ring-stone/10">
                  <Icon className="h-6 w-6 text-mint-dark" aria-hidden />
                  <h3 className="mt-4 text-base font-bold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <Stats />

      <section className="section bg-warm-white">
        <div className="container-page grid items-start gap-14 lg:grid-cols-2">
          <div className="lg:sticky lg:top-28">
            <SectionHeading eyebrow="Our journey" title="From one charger to a network" />
            <FadeUpOnScroll delay={0.1} className="mt-10 hidden lg:block">
              <Image
                src="/images/brand/sign-board.png"
                alt="Charge City station signage: plug in, scan, pay, drive"
                width={1600}
                height={900}
                sizes="40vw"
                className="rounded-3xl shadow-xl shadow-ink/10"
              />
            </FadeUpOnScroll>
          </div>
          <MilestoneTimeline items={milestones} />
        </div>
      </section>

      <Partners />
      <Testimonials />
      <CtaBand />
    </>
  );
}
