import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";

type CtaBandProps = {
  eyebrow?: string;
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export default function CtaBand({
  eyebrow = "Own. Operate. Earn.",
  title = "Start your own EV charging station",
  text = "End-to-end support to set up and run a profitable charging business with minimal daily involvement. Investment starts at ₹12 lakh.",
  primary = { label: "Start a Charging Station", href: "/start-an-ev-charging-station" },
  secondary = { label: "Talk to our team", href: "/contact" },
}: CtaBandProps) {
  return (
    <section className="bg-warm-white px-5 pb-20 sm:px-8 sm:pb-28">
      <FadeUpOnScroll>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-cta-band px-8 py-14 sm:px-14 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -bottom-40 h-[420px] w-[420px] rounded-full bg-mint/30 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <p className="eyebrow text-mint">{eyebrow}</p>
            <h2 className="mt-4 text-3xl leading-tight font-bold text-white sm:text-5xl">{title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">{text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={primary.href} variant="cta" size="lg">
                {primary.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button href={secondary.href} variant="white-ghost" size="lg">
                {secondary.label}
              </Button>
            </div>
          </div>
        </div>
      </FadeUpOnScroll>
    </section>
  );
}

export { CtaBand };
