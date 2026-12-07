"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import { indianPhoneRegex, sendEmail } from "@/lib/emailjs";
import { productInterestOptions, site } from "@/lib/site";
import { ErrorBanner, Field, type FormStatus, inputClass, PhoneInput, SuccessCard } from "./FormParts";

const schema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name"),
  lastName: z.string().trim().min(1, "Please enter your last name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().regex(indianPhoneRegex, "Enter a 10-digit Indian mobile number"),
  product: z.string().min(1, "Please choose what you're interested in"),
  message: z.string().trim().max(2000, "Please keep your message under 2,000 characters"),
  // Honeypot: real visitors never see or fill this.
  company_website: z.string().max(0),
});

type FormValues = z.infer<typeof schema>;

/** Matches a free-text product name (e.g. from ?product=) to one of the select options. */
function matchProduct(name?: string) {
  if (!name) return "";
  const lower = name.toLowerCase();
  return (
    productInterestOptions.find((o) => o.toLowerCase().startsWith(lower)) ??
    productInterestOptions.find((o) => lower.includes(o.toLowerCase().split(" (")[0])) ??
    ""
  );
}

export default function EnquiryForm({ defaultProduct }: { defaultProduct?: string }) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      product: matchProduct(defaultProduct),
      message: "",
      company_website: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("loading");
    try {
      await sendEmail("default", {
        form_name: "Website enquiry",
        first_name: values.firstName,
        last_name: values.lastName,
        name: `${values.firstName} ${values.lastName}`,
        from_name: `${values.firstName} ${values.lastName}`,
        email: values.email,
        reply_to: values.email,
        phone: `+91 ${values.phone}`,
        product: values.product,
        message: values.message || "(no message)",
      });
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <SuccessCard title="Thanks — we've got your enquiry">
        Our team will get back to you within one working day. For anything urgent, call{" "}
        <a href={site.phoneHref} className="font-semibold text-mint-dark">
          {site.phone}
        </a>
        .
      </SuccessCard>
    );
  }

  const aria = (name: keyof FormValues) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="firstName" label="First name" required error={errors.firstName?.message}>
          <input id="firstName" autoComplete="given-name" className={inputClass} {...aria("firstName")} {...register("firstName")} />
        </Field>
        <Field id="lastName" label="Last name" required error={errors.lastName?.message}>
          <input id="lastName" autoComplete="family-name" className={inputClass} {...aria("lastName")} {...register("lastName")} />
        </Field>
        <Field id="email" label="Email" required error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" className={inputClass} {...aria("email")} {...register("email")} />
        </Field>
        <Field id="phone" label="Phone" required error={errors.phone?.message}>
          <PhoneInput id="phone" invalid={!!errors.phone} {...aria("phone")} {...register("phone")} />
        </Field>
      </div>
      <Field id="product" label="I'm interested in" required error={errors.product?.message}>
        <select id="product" className={inputClass} {...aria("product")} {...register("product")}>
          <option value="" disabled>
            Choose a product or service
          </option>
          {productInterestOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </Field>
      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your site, vehicles or what you need"
          className={`${inputClass} resize-y`}
          {...aria("message")}
          {...register("message")}
        />
      </Field>
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" tabIndex={-1} autoComplete="off" {...register("company_website")} />
      </div>

      {status === "error" && (
        <ErrorBanner>
          We couldn&apos;t send your message. Please try again, or email us at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline">
            {site.email}
          </a>
          .
        </ErrorBanner>
      )}

      <Button type="submit" variant="cta" size="lg" className="w-full sm:w-auto" disabled={status === "loading"}>
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden />
            Send enquiry
          </>
        )}
      </Button>
    </form>
  );
}

export { EnquiryForm };
