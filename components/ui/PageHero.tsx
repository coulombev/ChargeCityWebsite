import Image from "next/image";
import type { ReactNode } from "react";
import FadeUpOnScroll from "./FadeUpOnScroll";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  actions?: ReactNode;
  image?: { src: string; alt: string; width: number; height: number };
  /** Use "contain" for product cut-outs, "cover" for photos. */
  imageFit?: "contain" | "cover";
};

/** Standard hero for inner pages. Holds the page's single <h1>. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  actions,
  image,
  imageFit = "cover",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-parchment pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-mint/15 blur-3xl"
      />
      <div
        className={`container-page relative grid items-center gap-12 ${
          image ? "lg:grid-cols-[1.1fr_0.9fr]" : ""
        }`}
      >
        <FadeUpOnScroll>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">{intro}</p>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </FadeUpOnScroll>
        {image && (
          <FadeUpOnScroll delay={0.1}>
            <div
              className={`relative overflow-hidden rounded-3xl ${
                imageFit === "cover" ? "aspect-[4/3] shadow-xl shadow-ink/10" : ""
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className={
                  imageFit === "cover"
                    ? "h-full w-full object-cover"
                    : "mx-auto h-auto max-h-[480px] w-auto object-contain"
                }
              />
            </div>
          </FadeUpOnScroll>
        )}
      </div>
    </section>
  );
}

export { PageHero };
