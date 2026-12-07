import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import CtaBand from "@/components/sections/CtaBand";
import Button from "@/components/ui/Button";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { buildMetadata, pageSchema } from "@/lib/metadata";

const page = {
  title: "EV Charging-as-a-Service — No Capital Investment",
  description:
    "Charge City installs, operates and maintains EV chargers at residential societies, fleets, malls, offices and highway stops — with no capital investment required.",
  path: "/solutions/charging-as-a-service",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: [
    "charging as a service",
    "EV charging no investment",
    "host EV charging station",
    "EV charging for societies malls offices",
  ],
});

const settings = [
  {
    title: "EV Fleets",
    href: "/solutions/fleet",
    image: { src: "/images/sites/fleet.jpg", width: 1555, height: 1600 },
    alt: "Electric fleet cars at a charging depot",
    points: [
      "Centralised, scalable charging for delivery and transport fleets.",
      "Chargers at fleet depots charge many vehicles at once, quickly and efficiently.",
      "Fleet managers monitor activity, manage usage and optimise charging schedules.",
    ],
  },
  {
    title: "Residential Societies",
    href: "/solutions/residential",
    image: { src: "/images/sites/faridabad.jpg", width: 1024, height: 1024 },
    alt: "Charger installed at an RWA building in Faridabad",
    points: [
      "Chargers installed in common parking areas or designated spots.",
      "Residents charge at home by subscription or pay-as-you-go.",
      "Scheduling and reservations make sure a charger is free when needed.",
    ],
  },
  {
    title: "Malls",
    href: "/solutions/commercial",
    image: { src: "/images/sites/select-citywalk.jpg", width: 1357, height: 1143 },
    alt: "Charge City chargers at Select CITYWALK mall",
    points: [
      "Attract environmentally conscious shoppers and offer added convenience.",
      "Chargers in well-lit, accessible areas — shoppers charge while they shop.",
      "In-app payments and reservations keep it hassle-free.",
    ],
  },
  {
    title: "Office Buildings",
    href: "/solutions/commercial",
    image: { src: "/images/sites/assotech.jpeg", width: 1156, height: 1252 },
    alt: "Charger at Assotech Business Cresterra office complex",
    points: [
      "Encourage employees and visitors to drive electric.",
      "Centralised platform for monitoring, access control and billing.",
      "Employees charge while they work; visitors charge during their stay.",
    ],
  },
];

const steps = [
  { title: "Site survey", text: "We assess your parking, power supply and expected demand — free of charge." },
  { title: "Install", text: "We supply and install the right chargers, signage and connectivity." },
  { title: "Operate", text: "We run the chargers: app access, payments, monitoring and maintenance." },
  { title: "Benefit", text: "Your users get reliable charging and you get an EV-ready property." },
];

export default function ChargingAsAServicePage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <PageHero
        eyebrow="Solutions · Charging-as-a-Service"
        title="EV charging at your property. No capital investment."
        intro="We provide charging infrastructure as a complete service for residential societies, EV fleets, malls, office buildings and highway stops — so you can offer EV charging without buying or running the hardware."
        actions={
          <Button
            href={`/contact?product=${encodeURIComponent("Host a Charging Station (Charging-as-a-Service)")}`}
            variant="cta"
            size="lg"
          >
            Host a charging station
          </Button>
        }
        image={{
          src: "/images/sites/assotech-2.jpg",
          alt: "Charge City DC charging station with an electric SUV",
          width: 1200,
          height: 1600,
        }}
      />

      <section className="section bg-warm-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="Four steps to an EV-ready property"
          />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <FadeUpOnScroll delay={i * 0.06} className="h-full rounded-3xl bg-parchment p-7 ring-1 ring-stone/10">
                  <span className="font-serif text-4xl font-extrabold text-mint">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{s.text}</p>
                </FadeUpOnScroll>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-page">
          <SectionHeading
            eyebrow="Where we work"
            title="Designed for the way each place charges"
          />
          <div className="mt-14 space-y-16">
            {settings.map((s, i) => (
              <FadeUpOnScroll key={s.title}>
                <article className="grid items-center gap-10 lg:grid-cols-2">
                  <div
                    className={`relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl shadow-ink/10 ${
                      i % 2 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={s.image.src}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-5xl font-extrabold text-mint/40">0{i + 1}</p>
                    <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{s.title}</h3>
                    <ul className="mt-6 space-y-3">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-3 text-stone">
                          <Check className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <Button href={s.href} variant="ghost">
                        Learn more
                      </Button>
                    </div>
                  </div>
                </article>
              </FadeUpOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="No capital investment"
        title="Make your property EV-ready"
        text="Tell us about your site and we'll arrange a free survey and proposal."
        primary={{ label: "Request a site survey", href: "/contact" }}
        secondary={{ label: "Or own a station yourself", href: "/start-an-ev-charging-station" }}
      />
    </>
  );
}
