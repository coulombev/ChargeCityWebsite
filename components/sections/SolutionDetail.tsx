import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { StaggerItem } from "@/components/ui/StaggerContainer";

export type SolutionDetailProps = {
  benefitsTitle: string;
  benefits: { Icon: LucideIcon; title: string; text: string }[];
  includedTitle: string;
  included: string[];
  image: { src: string; alt: string; width: number; height: number };
  related: { label: string; href: string }[];
};

/** Shared body for the residential, commercial and fleet solution pages. */
export default function SolutionDetail({
  benefitsTitle,
  benefits,
  includedTitle,
  included,
  image,
  related,
}: SolutionDetailProps) {
  return (
    <>
      <section className="section bg-warm-white">
        <div className="container-page">
          <SectionHeading eyebrow="Benefits" title={benefitsTitle} />
          <StaggerContainer className="mt-12 grid gap-5 md:grid-cols-3">
            {benefits.map(({ Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-3xl bg-parchment p-7 ring-1 ring-stone/10">
                  <span className="inline-flex rounded-2xl bg-mint-pale p-3 text-mint-dark">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <FadeUpOnScroll>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl shadow-ink/10">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeUpOnScroll>
          <div>
            <SectionHeading eyebrow="What's included" title={includedTitle} />
            <ul className="mt-8 space-y-3.5">
              {included.map((item) => (
                <li key={item} className="flex gap-3 text-ink">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-stone/15 pt-6">
              {related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-mint-dark hover:underline"
                >
                  {r.label}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export { SolutionDetail };
