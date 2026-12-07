import Image from "next/image";
import { Check, Download } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Charger } from "@/lib/products";

export default function ProductImageCard({ charger }: { charger: Charger }) {
  const quoteHref = `/contact?product=${encodeURIComponent(`${charger.maker} ${charger.name}`)}`;
  return (
    <article
      id={charger.id}
      className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-stone/10"
    >
      <div className="relative flex h-72 items-center justify-center bg-gradient-to-b from-mint-pale to-parchment p-8">
        <span className="absolute top-5 left-5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-mint-dark ring-1 ring-mint/30">
          {charger.type} · {charger.power}
        </span>
        <Image
          src={charger.image.src}
          alt={charger.image.alt}
          width={charger.image.width}
          height={charger.image.height}
          sizes="(min-width: 1024px) 18rem, 60vw"
          className="h-full w-auto object-contain drop-shadow-xl"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="eyebrow">{charger.maker}</p>
        <h3 className="mt-1 text-2xl font-bold">{charger.name}</h3>
        <p className="mt-2 text-sm text-stone">{charger.summary}</p>
        <ul className="mt-5 flex-1 space-y-2.5">
          {charger.specs.map((spec) => (
            <li key={spec} className="flex gap-2.5 text-sm text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden />
              {spec}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2">
          <Button href={quoteHref} variant="cta">
            Request quote
          </Button>
          <Button href={charger.brochure.href} variant="ghost">
            <Download className="h-4 w-4" aria-hidden />
            {charger.brochure.label}
          </Button>
        </div>
      </div>
    </article>
  );
}

export { ProductImageCard };
