"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

export type Hotspot = {
  id: string;
  /** Position as a percentage of the image box. */
  x: number;
  y: number;
  title: string;
  text: string;
};

type Props = {
  hotspots: Hotspot[];
  activeId: string | null;
  onSelect: (id: string | null) => void;
};

export default function ChargerHotspots({ hotspots, activeId, onSelect }: Props) {
  return (
    <>
      {hotspots.map((h, i) => {
        const active = h.id === activeId;
        return (
          <div
            key={h.id}
            className="absolute"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
          >
            <button
              type="button"
              onClick={() => onSelect(active ? null : h.id)}
              aria-pressed={active}
              aria-label={`${i + 1}. ${h.title}`}
              className={`relative -translate-x-1/2 -translate-y-1/2 rounded-full p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                active ? "bg-ink text-white" : "bg-mint text-ink"
              }`}
            >
              {!active && (
                <span className="absolute inset-0 animate-ping rounded-full bg-mint/60 motion-reduce:hidden" />
              )}
              <Plus
                className={`relative h-4 w-4 transition-transform ${active ? "rotate-45" : ""}`}
                aria-hidden
              />
            </button>
            <AnimatePresence>
              {active && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className={`absolute top-6 z-10 w-56 rounded-2xl bg-white p-4 text-left shadow-xl shadow-ink/15 ring-1 ring-stone/10 ${
                    h.x > 55 ? "right-0" : "left-0"
                  }`}
                >
                  <p className="text-sm font-bold text-ink">{h.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-stone">{h.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </>
  );
}

export { ChargerHotspots };
