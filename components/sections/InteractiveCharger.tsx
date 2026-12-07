"use client";

import Image from "next/image";
import { useState } from "react";
import ChargerHotspots, { type Hotspot } from "./ChargerHotspots";

const hotspots: Hotspot[] = [
  {
    id: "display",
    x: 29,
    y: 15,
    title: '7" touchscreen display',
    text: "Shows live power, energy delivered and session cost so drivers always know where they stand.",
  },
  {
    id: "rfid",
    x: 29,
    y: 28,
    title: "RFID & app authentication",
    text: "Start a session with an RFID card or by scanning the QR code in the Charge City app.",
  },
  {
    id: "connector",
    x: 72,
    y: 50,
    title: "CCS-2 connector",
    text: "India's standard DC fast-charging connector, available as single or dual gun.",
  },
  {
    id: "network",
    x: 55,
    y: 20,
    title: "Always connected",
    text: "OCPP 1.6J over Wi-Fi, Ethernet or 4G, so the charger is monitored and updated from the cloud.",
  },
  {
    id: "cable",
    x: 64,
    y: 80,
    title: "Attached cable",
    text: "Heavy-duty tethered cable with a holster — nothing for the driver to carry.",
  },
];

export default function InteractiveCharger() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-sm">
        <div aria-hidden className="absolute inset-10 rounded-full bg-mint/25 blur-3xl" />
        <Image
          src="/images/products/tellus-30kw.png"
          alt="DC fast charger with labelled features"
          fill
          sizes="(min-width: 1024px) 24rem, 80vw"
          className="object-contain"
        />
        <ChargerHotspots hotspots={hotspots} activeId={activeId} onSelect={setActiveId} />
      </div>
      <ol className="space-y-2">
        {hotspots.map((h, i) => {
          const active = h.id === activeId;
          return (
            <li key={h.id}>
              <button
                type="button"
                onClick={() => setActiveId(active ? null : h.id)}
                aria-pressed={active}
                className={`flex w-full gap-4 rounded-2xl p-4 text-left transition-colors ${
                  active ? "bg-white ring-1 ring-mint" : "hover:bg-white/60"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    active ? "bg-ink text-white" : "bg-mint text-ink"
                  }`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold text-ink">{h.title}</span>
                  <span className="mt-0.5 block text-sm text-stone">{h.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export { InteractiveCharger };
