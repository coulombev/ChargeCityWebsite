"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, MapPin, Wallet } from "lucide-react";

const tabs = [
  {
    id: "find",
    label: "Find",
    Icon: MapPin,
    title: "Locate and navigate to chargers",
    points: [
      "See the nearest EV chargers on a live map",
      "Check charger status before you drive there",
      "Filter by connector and charger type",
      "Turn-by-turn navigation to the station",
    ],
    image: { src: "/images/app/slide-1.jpg", width: 1080, height: 1721 },
    alt: "App screen showing nearby chargers on a map",
  },
  {
    id: "reserve",
    label: "Reserve",
    Icon: CalendarClock,
    title: "Reserve a charging point in advance",
    points: [
      "Book a slot and skip the queue",
      "Avoid wait times at busy stations",
      "View upcoming and previous bookings",
      "Manage vehicles in your EV garage",
    ],
    image: { src: "/images/app/slide-2.jpg", width: 1080, height: 1725 },
    alt: "App screen for reserving a charger",
  },
  {
    id: "pay",
    label: "Pay",
    Icon: Wallet,
    title: "Pay and track every session",
    points: [
      "Integrated wallet and payment gateway",
      "Live session tracking and history",
      "Check past usage and transactions",
      "Redeem rewards on charging",
    ],
    image: { src: "/images/app/slide-3.jpg", width: 1080, height: 1725 },
    alt: "App screen showing wallet and payments",
  },
];

export default function MobileAppClient() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <div role="tablist" aria-label="App features" className="inline-flex rounded-full bg-white p-1 ring-1 ring-stone/10">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              type="button"
              id={`tab-${id}`}
              aria-selected={id === activeId}
              aria-controls={`panel-${id}`}
              onClick={() => setActiveId(id)}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                id === activeId ? "bg-ink text-white" : "text-stone hover:text-ink"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </button>
          ))}
        </div>
        <div id={`panel-${active.id}`} role="tabpanel" aria-labelledby={`tab-${active.id}`} className="mt-8 min-h-64">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="text-2xl font-bold sm:text-3xl">{active.title}</h3>
              <ul className="mt-6 space-y-3">
                {active.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-ink">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-mint" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-xs">
        <div aria-hidden className="absolute inset-6 rounded-full bg-mint/30 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <Image
              src={active.image.src}
              alt={active.alt}
              width={active.image.width}
              height={active.image.height}
              sizes="20rem"
              className="rounded-[2rem] shadow-2xl shadow-ink/20"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export { MobileAppClient };
