import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import FadeUpOnScroll from "@/components/ui/FadeUpOnScroll";
import JsonLd from "@/components/ui/JsonLd";
import { buildMetadata, pageSchema } from "@/lib/metadata";
import { site } from "@/lib/site";

const page = {
  title: "Contact Charge City",
  description:
    "Get a quote for EV chargers, the Charge City app and software, or Charging-as-a-Service. Call 1800-843-6467 (toll-free) or email info@chargecity.co.",
  path: "/contact",
};

export const metadata: Metadata = buildMetadata({
  ...page,
  keywords: ["contact Charge City", "EV charger quote", "EV charging enquiry"],
});

const contactItems = [
  { Icon: Phone, label: "Call us (toll-free)", value: site.phone, href: site.phoneHref },
  { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  {
    Icon: MapPin,
    label: "Office",
    value: `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string | string[] }>;
}) {
  const { product } = await searchParams;
  const defaultProduct = Array.isArray(product) ? product[0] : product;

  return (
    <>
      <JsonLd data={pageSchema(page)} />
      <section className="relative overflow-hidden bg-parchment pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-mint/15 blur-3xl"
        />
        <div className="container-page relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <FadeUpOnScroll>
            <p className="eyebrow mb-4">Contact us</p>
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">
              Let&apos;s talk about your charging plans
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-stone">
              Whether you need one home charger or a network of fast chargers, tell us what
              you&apos;re planning and we&apos;ll come back with options and a quote.
            </p>
            <ul className="mt-10 space-y-6">
              {contactItems.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint-pale text-mint-dark">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-stone uppercase">{label}</p>
                    {href ? (
                      <a href={href} className="mt-0.5 block font-semibold text-ink hover:text-mint-dark">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-semibold text-ink">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </FadeUpOnScroll>
          <FadeUpOnScroll delay={0.1}>
            <div className="rounded-3xl bg-white p-6 shadow-xl shadow-ink/5 ring-1 ring-stone/10 sm:p-10">
              <h2 className="text-2xl font-bold">Send us an enquiry</h2>
              <p className="mt-1 mb-8 text-sm text-stone">We usually reply within one working day.</p>
              <EnquiryForm defaultProduct={defaultProduct} />
            </div>
          </FadeUpOnScroll>
        </div>
      </section>
    </>
  );
}
