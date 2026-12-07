export type Charger = {
  id: string;
  name: string;
  maker: string;
  type: "AC" | "DC";
  summary: string;
  power: string;
  specs: string[];
  image: { src: string; width: number; height: number; alt: string };
  brochure: { href: string; label: string };
};

export const chargers: Charger[] = [
  {
    id: "brightblu-jolt-home",
    name: "Jolt Home",
    maker: "Brightblu",
    type: "AC",
    summary: "Plug-and-play smart charger for personal use at home.",
    power: "7.2 kW / 22 kW",
    specs: [
      "Manufactured in India",
      "Type-2 attached cable (3 m)",
      "Works with the Jolt Home app",
      "Wi-Fi, Ethernet or 4G SIM",
      "Plug-and-play for personal use",
      "2-year warranty, extendable by 2 years",
    ],
    image: {
      src: "/images/products/brightblu-jolt.png",
      width: 205,
      height: 291,
      alt: "Brightblu Jolt Home AC wall charger",
    },
    brochure: { href: "/brochures/brightblu-jolt-home.pdf", label: "Download brochure" },
  },
  {
    id: "brightblu-jolt-business",
    name: "Jolt Business",
    maker: "Brightblu",
    type: "AC",
    summary: "Networked AC charger for commercial sites, managed from the Charge City platform.",
    power: "7.2 kW / 22 kW",
    specs: [
      "Manufactured in India",
      "Type-2 attached cable (3 m)",
      "OCPP 1.6J compliant, works with the Charge City app",
      "Wi-Fi, Ethernet or 4G SIM",
      "Dynamic load management",
      "2-year warranty, extendable by 2 years",
    ],
    image: {
      src: "/images/products/brightblu-jolt-home.png",
      width: 205,
      height: 291,
      alt: "Brightblu Jolt Business AC charger",
    },
    brochure: { href: "/brochures/brightblu-jolt-business.pdf", label: "Download brochure" },
  },
  {
    id: "tellus-dc",
    name: "DC Fast Charger",
    maker: "Tellus",
    type: "DC",
    summary: "High-power DC fast charging for highways, fleets and public stations.",
    power: "30 – 200 kW",
    specs: [
      "CCS-2 attached cable, single or dual gun",
      "30 / 60 / 120 / 160 / 200 kW options",
      "OCPP 1.6J compliant, works with the Charge City app",
      "Wi-Fi, Ethernet and 4G as standard",
      '7" LCD touchscreen display',
      "2-year manufacturer warranty",
    ],
    image: {
      src: "/images/products/tellus-30kw.png",
      width: 600,
      height: 800,
      alt: "Tellus DC fast EV charger with CCS-2 cable",
    },
    brochure: { href: "/brochures/tellus-dc-fast-charger.pdf", label: "Download data sheet" },
  },
  {
    id: "exicom-dc",
    name: "Harmony DC Fast Charger",
    maker: "Exicom",
    type: "DC",
    summary: "Made-in-India multi-standard DC charger with built-in cable management.",
    power: "30 – 200 kW",
    specs: [
      "Manufactured in India",
      "CCS-2 attached cable, single or dual gun",
      "30 / 60 / 120 / 180 / 200 kW options",
      "Cable management system",
      "OCPP 1.6J compliant, Wi-Fi, Ethernet and 4G as standard",
      '7" LCD touchscreen, 2-year manufacturer warranty',
    ],
    image: {
      src: "/images/products/exicom-2.png",
      width: 380,
      height: 655,
      alt: "Exicom Harmony DC fast charger",
    },
    brochure: { href: "/brochures/exicom-harmony-dc-charger.pdf", label: "Download data sheet" },
  },
];
