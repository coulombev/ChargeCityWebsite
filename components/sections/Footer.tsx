import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { legalLinks, productLinks, site, solutionLinks } from "@/lib/site";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Start a Charging Station", href: "/start-an-ev-charging-station" },
  { label: "Contact", href: "/contact" },
  { label: "Operator Portal", href: site.portalUrl },
];

const socials = [
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "LinkedIn", href: site.social.linkedin, Icon: Linkedin },
];

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
        {title}
      </p>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            {l.href.startsWith("http") ? (
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/75 transition-colors hover:text-mint"
              >
                {l.label}
              </a>
            ) : (
              <Link
                href={l.href}
                className="text-sm text-white/75 transition-colors hover:text-mint"
              >
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-dark-footer text-white">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Charge City home">
            <Image
              src="/images/brand/logo.png"
              alt=""
              width={795}
              height={682}
              className="h-10 w-auto"
            />
            <span className="font-serif text-lg font-extrabold tracking-tight">
              CHARGE <span className="text-mint">CITY</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            EV chargers, a charging app and AI-enabled management software for
            individuals, businesses and fleets across India.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/75">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-3 hover:text-mint">
                <Phone className="h-4 w-4 text-mint" aria-hidden />
                {site.phone} (Toll-free)
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-mint">
                <Mail className="h-4 w-4 text-mint" aria-hidden />
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden />
              <span>
                {site.address.street}, {site.address.city}, {site.address.region}{" "}
                {site.address.postalCode}
              </span>
            </li>
          </ul>
          <div className="mt-6 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Charge City on ${label}`}
                className="rounded-full border border-white/15 p-2.5 text-white/75 transition-colors hover:border-mint hover:text-mint"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          <LinkColumn title="Products" links={productLinks} />
          <LinkColumn title="Solutions" links={solutionLinks} />
          <LinkColumn title="Company" links={companyLinks} />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName} (Charge City). All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-mint">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
