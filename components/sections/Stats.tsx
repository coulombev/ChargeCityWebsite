import CounterStat from "@/components/ui/CounterStat";

const stats = [
  { value: 15000, suffix: "+", label: "Charging sessions" },
  { value: 150000, suffix: "+", label: "Units of energy dispensed" },
  { value: 1000, suffix: "+", label: "Customers" },
  { value: 2019, suffix: "", label: "Charging since", grouping: false },
];

export default function Stats() {
  return (
    <section aria-labelledby="stats-heading" className="bg-cta-band py-20">
      <div className="container-page">
        <h2 id="stats-heading" className="eyebrow text-mint">
          Charge City in numbers
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s) => (
            <CounterStat key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

export { Stats };
