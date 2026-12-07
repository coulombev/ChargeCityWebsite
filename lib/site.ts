// Single source of truth for company details and navigation.

export const site = {
  name: "Charge City",
  legalName: "Coulomb EV Solutions Pvt Ltd",
  url: "https://chargecity.co",
  tagline: "Smart EV Charging Equipment and Software Solutions",
  description:
    "Charge City delivers EV chargers, a charging app and AI-enabled charging management software to individuals, businesses and fleets across India.",
  phone: "1800-843-6467",
  phoneHref: "tel:18008436467",
  email: "info@chargecity.co",
  address: {
    street:
      "Regus, Plot No. 22, Upper Ground Floor, Tower 2, Assotech Business Cresterra, Sector 135",
    city: "Noida",
    region: "Uttar Pradesh",
    postalCode: "201301",
    country: "IN",
  },
  geo: { latitude: 28.5004, longitude: 77.3912 },
  appDownloadUrl: "https://onelink.to/yms5mp",
  portalUrl: "https://portal.chargecity.co/",
  social: {
    facebook: "https://www.facebook.com/chargecitydelhi/",
    instagram: "https://www.instagram.com/chargecityapp/",
    linkedin: "https://www.linkedin.com/company/charge-city/",
  },
  founded: "2019",
} as const;

export const shortAddress =
  "Assotech Business Cresterra, Sector 135, Noida, UP 201301";

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href?: string; children?: NavLink[] };

export const productLinks: NavLink[] = [
  {
    label: "EV Chargers",
    href: "/products/ev-chargers",
    description: "AC and DC chargers for homes, businesses and highways",
  },
  {
    label: "Mobile App",
    href: "/products/mobile-app",
    description: "Find, reserve and pay for charging in one app",
  },
  {
    label: "Charging Management Software",
    href: "/products/charging-management-software",
    description: "AI-enabled cloud platform for CPOs and fleets",
  },
];

export const solutionLinks: NavLink[] = [
  {
    label: "Charging-as-a-Service",
    href: "/solutions/charging-as-a-service",
    description: "We install and run chargers at no capital cost to you",
  },
  {
    label: "Residential Societies",
    href: "/solutions/residential",
    description: "Shared charging for apartment parking",
  },
  {
    label: "Commercial & Retail",
    href: "/solutions/commercial",
    description: "Malls, offices, hotels and highway stops",
  },
  {
    label: "EV Fleets",
    href: "/solutions/fleet",
    description: "Depot charging with scheduling and monitoring",
  },
];

export const mainNav: NavGroup[] = [
  { label: "Products", children: productLinks },
  { label: "Solutions", children: solutionLinks },
  { label: "Start a Charging Station", href: "/start-an-ev-charging-station" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

export const productInterestOptions = [
  "Brightblu Jolt Home (AC)",
  "Brightblu Jolt Business (AC)",
  "Tellus DC Fast Charger",
  "Exicom Harmony DC Fast Charger",
  "EV Charging App and Software",
  "Host a Charging Station (Charging-as-a-Service)",
  "Start a Charging Station",
  "AI Predictive Analytics",
  "Something else",
] as const;
