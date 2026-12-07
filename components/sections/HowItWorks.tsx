import Image from "next/image";
import { CreditCard, Car, PlugZap, QrCode } from "lucide-react";
import Button from "@/components/ui/Button";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

const steps = [
  { Icon: PlugZap, title: "Plug in", text: "Find a charger in the app and plug in your vehicle." },
  { Icon: QrCode, title: "Scan", text: "Scan the QR code on the charger to start your session." },
  { Icon: CreditCard, title: "Pay", text: "Pay securely from your in-app wallet — no cash, no cards." },
  { Icon: Car, title: "Drive", text: "Track the session live and drive off when you're charged." },
];

export default function HowItWorks() {
  return (
    <section className="section bg-warm-white">
      <div className="container-page grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="How charging works"
            title="Plug in. Scan. Pay. Drive."
            intro="Charging at a Charge City station takes four simple steps with the Charge City app."
          />
          <ol className="mt-10 space-y-6">
            {steps.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <FadeUpOnScroll delay={i * 0.06} className="flex gap-5">
                  <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-ink">
                    <Icon className="h-5 w-5" aria-hidden />
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-stone">{text}</p>
                  </div>
                </FadeUpOnScroll>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <Button href={site.appDownloadUrl} variant="primary" size="lg">
              Download the app
            </Button>
          </div>
        </div>
        <FadeUpOnScroll delay={0.1}>
          <div className="relative mx-auto max-w-md">
            <div aria-hidden className="absolute inset-8 rounded-full bg-mint/25 blur-3xl" />
            <Image
              src="/images/app/slide-1.jpg"
              alt="Charge City app screen: quickly find chargers for your vehicle"
              width={1080}
              height={1721}
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="relative rounded-[2rem] shadow-2xl shadow-ink/15"
            />
          </div>
        </FadeUpOnScroll>
      </div>
    </section>
  );
}

export { HowItWorks };
