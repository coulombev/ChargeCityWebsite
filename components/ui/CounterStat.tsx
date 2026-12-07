"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CounterStatProps = {
  value: number;
  suffix?: string;
  label: string;
  /** Set false for values like years that shouldn't get thousands separators. */
  grouping?: boolean;
};

const format = (n: number, grouping: boolean) =>
  grouping ? Math.round(n).toLocaleString("en-IN") : String(Math.round(n));

export default function CounterStat({
  value,
  suffix = "",
  label,
  grouping = true,
}: CounterStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setDisplay,
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <div ref={ref}>
      <p className="font-serif text-4xl font-bold text-white tabular-nums sm:text-5xl">
        {format(reduce ? value : display, grouping)}
        <span className="text-mint">{suffix}</span>
      </p>
      <p className="mt-2 text-sm tracking-wide text-white/60 uppercase">{label}</p>
    </div>
  );
}

export { CounterStat };
