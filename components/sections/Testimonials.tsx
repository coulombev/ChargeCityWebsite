import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { StaggerItem } from "@/components/ui/StaggerContainer";

// Press coverage of Charge City. Swap in customer quotes here once they're collected.
export const pressItems = [
  {
    outlet: "HT Auto",
    logo: { src: "/images/press/ht-auto.png", width: 403, height: 125 },
    headline: "Delhi gets two more EV charging stations at Select CITYWALK mall",
    href: "https://auto.hindustantimes.com/auto/news/delhi-gets-two-more-ev-charging-stations-at-select-citywalk-mall-41639392081880.html",
  },
  {
    outlet: "Mercom India",
    logo: { src: "/images/press/mercom.png", width: 225, height: 225 },
    headline: "EV sector expectations from Union Budget 2022",
    href: "https://www.mercomindia.com/electric-vehicle-sector-budget-2022",
  },
  {
    outlet: "Financial Express",
    logo: { src: "/images/press/express-drives.jpg", width: 176, height: 176 },
    headline: "Indian EV industry welcomes incentives under the new Maharashtra EV policy",
    href: "https://www.financialexpress.com/auto/electric-vehicles/indian-ev-industry-welcomes-incentives-under-new-maharashtra-ev-policy-2021-smev-sohinder-gill-hero-electric-ather-charge-city-omega-sieki/2289959/",
  },
];

export default function Testimonials() {
  return (
    <section className="section bg-warm-white">
      <div className="container-page">
        <SectionHeading eyebrow="In the news" title="Charge City in the press" />
        <StaggerContainer className="mt-12 grid gap-5 md:grid-cols-3">
          {pressItems.map((item) => (
            <StaggerItem key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-3xl bg-parchment p-7 ring-1 ring-stone/10 transition-shadow hover:shadow-xl hover:shadow-ink/5"
              >
                <div className="flex h-12 items-center">
                  <Image
                    src={item.logo.src}
                    alt={item.outlet}
                    width={item.logo.width}
                    height={item.logo.height}
                    sizes="140px"
                    className="max-h-10 w-auto object-contain"
                  />
                </div>
                <p className="mt-6 flex-1 font-serif text-lg leading-snug font-semibold text-ink">
                  {item.headline}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-dark">
                  Read on {item.outlet}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export { Testimonials };
