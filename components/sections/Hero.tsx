import Image from "next/image";
import { ArrowRight, BatteryCharging, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-parchment pt-28 pb-20 sm:pt-36 lg:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 -right-32 h-[620px] w-[620px] rounded-full bg-mint/20 blur-3xl"
      />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <FadeUpOnScroll>
          <p className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint-pale px-3 py-1 text-xs font-semibold text-mint-dark">
            <Zap className="h-3.5 w-3.5" aria-hidden />
            Powering EV charging across India since 2019
          </p>
          <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Smart EV charging equipment and{" "}
            <span className="text-mint-dark">software solutions</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone">
            Charge City delivers reliable EV chargers, a simple charging app and
            AI-enabled cloud software to individuals, businesses and fleets — powering
            the future of sustainable mobility.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/products/ev-chargers" variant="cta" size="lg">
              Explore EV Chargers
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button href="/start-an-ev-charging-station" variant="ghost" size="lg">
              Start a Charging Station
            </Button>
          </div>
        </FadeUpOnScroll>

        <FadeUpOnScroll delay={0.12} className="relative">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/15">
            <Image
              src="/images/sites/assotech-2.jpg"
              alt="An electric SUV charging at a Charge City DC charging station in Noida"
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-8 -left-2 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-xl shadow-ink/10 backdrop-blur sm:left-0 lg:-left-10">
            <span className="rounded-xl bg-mint-pale p-2.5 text-mint-dark">
              <BatteryCharging className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="font-serif text-lg font-bold">15,000+</p>
              <p className="text-xs text-stone">charging sessions delivered</p>
            </div>
          </div>
        </FadeUpOnScroll>
      </div>
    </section>
  );
}

export { Hero };
