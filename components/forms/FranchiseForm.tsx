"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import { indianPhoneRegex, sendEmail } from "@/lib/emailjs";
import { site } from "@/lib/site";
import { ErrorBanner, Field, type FormStatus, inputClass, PhoneInput, SuccessCard } from "./FormParts";

const investmentOptions = ["₹10–20 lakh", "₹20–40 lakh", "₹40–60 lakh", "Above ₹60 lakh"] as const;
const occupationOptions = ["Business", "Professional / Job", "Freelancer", "Not currently working", "Other"] as const;

const schema = z
  .object({
    firstName: z.string().trim().min(1, "Please enter your first name"),
    lastName: z.string().trim().min(1, "Please enter your last name"),
    email: z.string().trim().email("Please enter a valid email address"),
    phone: z.string().trim().regex(indianPhoneRegex, "Enter a 10-digit Indian mobile number"),
    city: z.string().trim().min(1, "Please enter your city"),
    state: z.string().trim().min(1, "Please enter your state"),
    investment: z.string().min(1, "Please choose an investment range"),
    occupation: z.string(),
    horizon: z
      .string()
      .trim()
      .regex(/^\d{1,2}$/, "Enter the number of years, e.g. 5"),
    hasLocation: z.enum(["yes", "no"], { message: "Please choose yes or no" }),
    locationCity: z.string().trim(),
    company_website: z.string().max(0),
  })
  .refine((v) => v.hasLocation !== "yes" || v.locationCity.length > 0, {
    message: "Please tell us which city the location is in",
    path: ["locationCity"],
  });

type FormValues = z.infer<typeof schema>;

export default function FranchiseForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      city: "",
      state: "",
      investment: "",
      occupation: "",
      horizon: "",
      locationCity: "",
      company_website: "",
    },
  });

  const hasLocation = useWatch({ control, name: "hasLocation" });

  const onSubmit = async (v: FormValues) => {
    setStatus("loading");
    try {
      await sendEmail("franchise", {
        form_name: "Start a charging station",
        first_name: v.firstName,
        last_name: v.lastName,
        name: `${v.firstName} ${v.lastName}`,
        from_name: `${v.firstName} ${v.lastName}`,
        email: v.email,
        reply_to: v.email,
        phone: `+91 ${v.phone}`,
        city: v.city,
        state: v.state,
        investment: v.investment,
        occupation: v.occupation || "Not specified",
        investment_horizon: `${v.horizon} years`,
        has_location: v.hasLocation === "yes" ? "Yes" : "No",
        location_city: v.hasLocation === "yes" ? v.locationCity : "-",
        message: [
          `City: ${v.city}, ${v.state}`,
          `Investment appetite: ${v.investment}`,
          `Occupation: ${v.occupation || "Not specified"}`,
          `Investment horizon: ${v.horizon} years`,
          `Has a location: ${v.hasLocation === "yes" ? `Yes (${v.locationCity})` : "No"}`,
        ].join("\n"),
      });
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <SuccessCard title="Thanks for your interest!">
        Our business team will call you to talk through locations, chargers and returns. Welcome
        to the rEVolution.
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
        <Field id="city" label="City of residence" required error={errors.city?.message}>
          <input id="city" autoComplete="address-level2" className={inputClass} {...aria("city")} {...register("city")} />
        </Field>
        <Field id="state" label="State" required error={errors.state?.message}>
          <input id="state" autoComplete="address-level1" className={inputClass} {...aria("state")} {...register("state")} />
        </Field>
        <Field id="investment" label="Investment appetite" required error={errors.investment?.message}>
          <select id="investment" className={inputClass} {...aria("investment")} {...register("investment")}>
            <option value="" disabled>
              Choose a range
            </option>
            {investmentOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field id="horizon" label="Investment horizon (years)" required error={errors.horizon?.message}>
          <input id="horizon" inputMode="numeric" placeholder="e.g. 5" className={inputClass} {...aria("horizon")} {...register("horizon")} />
        </Field>
        <Field id="occupation" label="Occupation" error={errors.occupation?.message}>
          <select id="occupation" className={inputClass} {...register("occupation")}>
            <option value="">Prefer not to say</option>
            {occupationOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-ink">
          Do you have a potential location for a charging station?
          <span className="text-mint-dark"> *</span>
        </legend>
        <div className="flex gap-3">
          {(["yes", "no"] as const).map((v) => (
            <label
              key={v}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-stone/20 bg-warm-white px-4 py-2.5 text-sm has-[:checked]:border-mint has-[:checked]:bg-mint-pale"
            >
              <input type="radio" value={v} className="accent-mint" {...register("hasLocation")} />
              {v === "yes" ? "Yes" : "No"}
            </label>
          ))}
        </div>
        {errors.hasLocation && (
          <p className="mt-1.5 text-xs text-red-600">{errors.hasLocation.message}</p>
        )}
      </fieldset>

      {hasLocation === "yes" && (
        <Field id="locationCity" label="Which city is the location in?" required error={errors.locationCity?.message}>
          <input id="locationCity" className={inputClass} {...aria("locationCity")} {...register("locationCity")} />
        </Field>
      )}

      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="franchise_company_website">Leave this empty</label>
        <input id="franchise_company_website" tabIndex={-1} autoComplete="off" {...register("company_website")} />
      </div>

      {status === "error" && (
        <ErrorBanner>
          We couldn&apos;t send your details. Please try again, or call us on{" "}
          <a href={site.phoneHref} className="font-semibold underline">
            {site.phone}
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
            Submit
          </>
        )}
      </Button>
    </form>
  );
}

export { FranchiseForm };
