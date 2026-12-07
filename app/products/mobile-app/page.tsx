import type { Metadata } from "next";
import Image from "next/image";
import { Check, Download } from "lucide-react";
import CtaBand from "@/components/sections/CtaBand";
import Button from "@/components/ui/Button";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { buildMetadata, pageSchema } from "@/lib/metadata";
import { site } from "@/lib/site";
import MobileAppClient from "./MobileAppClient";

const page = {
  title: "EV Charging App — Find, Reserve & Pay",
  description:
    "The Charge City app lets EV drivers find nearby chargers, check live status, reserve a slot and pay from an in-app wallet. White-label versions available for CPOs and OEMs.",
  path: "/products/mobile-app",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: [
    "EV charging app India",
    "find EV charger",
    "white label EV charging app",
    "EV charger booking app",
  ],
});

const whiteLabel = [
  "Your brand name, logo and colours",
  "Custom features and functionality",
  "Powered by Charge City's backend platform",
  "For CPOs, charger OEMs and utilities",
];

export default function MobileAppPage() {
  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <PageHero
        eyebrow="Products · Mobile App"
        title="Intuitive EV charging, right in your pocket"
        intro="Own an electric car? With the Charge City app you can find nearby stations, reserve a charger and pay for your session — all in one place."
        actions={
          <>
            <Button href={site.appDownloadUrl} variant="cta" size="lg">
              <Download className="h-4 w-4" aria-hidden />
              Download the app
            </Button>
            <Button href="#white-label" variant="ghost" size="lg">
              White-label app
            </Button>
          </>
        }
        image={{
          src: "/images/app/app-mockup.png",
          alt: "Charge City app showing chargers nearby on a map",
          width: 1080,
          height: 1416,
        }}
        imageFit="contain"
      />

      <section className="section bg-parchment">
        <div className="container-page">
          <SectionHeading
            eyebrow="Start · Charge · Pay"
            title="Everything a driver needs"
            intro="From finding a charger to paying for the session, the app takes care of it."
          />
          <div className="mt-12">
            <MobileAppClient />
          </div>
        </div>
      </section>

      <section id="white-label" className="section scroll-mt-20 bg-warm-white">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <FadeUpOnScroll>
            <Image
              src="/images/app/device-mockup.png"
              alt="White-labelled EV charging app on phone and tablet"
              width={1600}
              height={1600}
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="mx-auto w-full max-w-lg"
            />
          </FadeUpOnScroll>
          <div>
            <SectionHeading
              eyebrow="White-labelled solutions"
              title="An EV charging app in your own brand"
              intro="We build customised, white-labelled charging apps for charge point operators, EV charger manufacturers, utilities and other businesses — combined with Charge City's backend software."
            />
            <ul className="mt-8 space-y-3">
              {whiteLabel.map((item) => (
                <li key={item} className="flex gap-3 text-ink">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Button
                href={`/contact?product=${encodeURIComponent("EV Charging App and Software")}`}
                variant="primary"
                size="lg"
              >
                Request a quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Run your own network"
        title="Pair the app with our management software"
        text="Monitor every charger, set pricing and get paid — the app and the operator platform work as one."
        primary={{ label: "Explore the software", href: "/products/charging-management-software" }}
        secondary={{ label: "Contact sales", href: "/contact" }}
      />
    </>
  );
}
