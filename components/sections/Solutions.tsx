import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { StaggerItem } from "@/components/ui/StaggerContainer";

const items = [
  {
    title: "EV Chargers",
    text: "Robust, reliable and affordable AC and DC chargers for private and commercial use — from 7.2 kW home units to 200 kW fast chargers.",
    href: "/products/ev-chargers",
    image: { src: "/images/products/exicom-2.png", width: 380, height: 655 },
    alt: "Exicom DC fast charger",
  },
  {
    title: "Mobile App",
    text: "Find, reserve and pay for charging in one app. Start, charge, pay — with live charger status and an integrated wallet.",
    href: "/products/mobile-app",
    image: { src: "/images/app/app-mockup.png", width: 1080, height: 1416 },
    alt: "Charge City app showing nearby chargers on a map",
  },
  {
    title: "Charging Management Software",
    text: "AI-enabled, OCPP-compliant cloud software that helps operators and fleets monitor, price and optimise every session.",
    href: "/products/charging-management-software",
    image: { src: "/images/products/dashboard.jpg", width: 1600, height: 900 },
    alt: "Charge City operator dashboard with charging analytics",
  },
  {
    title: "Charging-as-a-Service",
    text: "We install, run and maintain chargers at your property with no capital investment — for societies, malls, offices and fleets.",
    href: "/solutions/charging-as-a-service",
    image: { src: "/images/sites/select-citywalk.jpg", width: 1357, height: 1143 },
    alt: "Charge City chargers at Select CITYWALK mall, New Delhi",
  },
];

export default function Solutions() {
  return (
    <section className="section bg-warm-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="What we do"
          title="Everything you need to charge, operate and grow"
          intro="Hardware, software and service from one partner — so drivers get a seamless experience and operators get a business that runs itself."
        />
        <StaggerContainer className="mt-14 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <StaggerItem key={item.href}>
              <Link
                href={item.href}
                className="group grid h-full overflow-hidden rounded-3xl bg-parchment ring-1 ring-stone/10 transition-shadow hover:shadow-xl hover:shadow-ink/5 sm:grid-cols-[1fr_0.8fr]"
              >
                <div className="flex flex-col p-7 sm:p-8">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">{item.text}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-dark">
                    Learn more
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
                <div className="relative h-56 bg-mint-pale sm:h-auto">
                  <Image
                    src={item.image.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 22vw, 100vw"
                    className={
                      item.image.width > item.image.height
                        ? "object-cover transition-transform duration-500 group-hover:scale-105"
                        : "object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                    }
                  />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export { Solutions };
