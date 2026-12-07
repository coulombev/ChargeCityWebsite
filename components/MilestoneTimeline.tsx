import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";

export type Milestone = { year: string; title: string; text: string };

export default function MilestoneTimeline({ items }: { items: Milestone[] }) {
  return (
    <ol className="relative border-l-2 border-mint/30 pl-8 sm:pl-12">
      {items.map((m, i) => (
        <li key={m.year + m.title} className="relative pb-12 last:pb-0">
          <span
            aria-hidden
            className="absolute top-1.5 -left-[41px] h-4 w-4 rounded-full border-4 border-warm-white bg-mint ring-2 ring-mint/40 sm:-left-[57px]"
          />
          <FadeUpOnScroll delay={i * 0.05}>
            <p className="font-serif text-3xl font-extrabold text-mint-dark">{m.year}</p>
            <h3 className="mt-2 text-xl font-bold">{m.title}</h3>
            <p className="mt-2 max-w-xl leading-relaxed text-stone">{m.text}</p>
          </FadeUpOnScroll>
        </li>
      ))}
    </ol>
  );
}

export { MilestoneTimeline };
