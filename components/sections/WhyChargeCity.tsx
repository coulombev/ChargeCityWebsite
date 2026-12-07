import Image from "next/image";
import { Cpu, Headset, IndianRupee, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  {
    Icon: ShieldCheck,
    title: "Proven hardware",
    text: "OCPP 1.6J-compliant AC and DC chargers from trusted makers, many manufactured in India.",
  },
  {
    Icon: Cpu,
    title: "AI-enabled software",
    text: "Our cloud platform optimises sessions, balances load and flags faults before they cost you.",
  },
  {
    Icon: IndianRupee,
    title: "Flexible business models",
    text: "Buy outright, own and operate a station, or let us run it with Charging-as-a-Service.",
  },
  {
    Icon: Headset,
    title: "End-to-end support",
    text: "Site survey, installation, commissioning, maintenance and customer support — handled.",
  },
];

export default function WhyChargeCity() {
  return (
    <section className="section bg-parchment">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeUpOnScroll>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl shadow-ink/10">
            <Image
              src="/images/sites/select-citywalk.jpg"
              alt="Charge City wall-mounted chargers at Select CITYWALK, Saket"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </FadeUpOnScroll>
        <div>
          <SectionHeading
            eyebrow="Why Charge City"
            title="Making EV charging accessible and convenient for all"
            intro="As an integrated EV charging distributor, network operator and software provider, we bring every piece of the charging puzzle together — backed by a team that's been doing it since 2019."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {reasons.map(({ Icon, title, text }, i) => (
              <FadeUpOnScroll key={title} delay={i * 0.06}>
                <Icon className="h-6 w-6 text-mint-dark" aria-hidden />
                <h3 className="mt-3 text-base font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone">{text}</p>
              </FadeUpOnScroll>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/about" variant="ghost">
              About Charge City
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export { WhyChargeCity };
