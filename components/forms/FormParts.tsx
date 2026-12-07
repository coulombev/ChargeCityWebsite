import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";

export const inputClass =
  "w-full px-4 py-2.5 bg-warm-white border border-stone/20 rounded-xl font-sans text-sm text-ink focus:outline-none focus:border-mint transition-colors";

export type FormStatus = "idle" | "loading" | "success" | "error";

export function Field({
  id,
  label,
  required,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-mint-dark"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/** Split +91 prefix and 10-digit number input. Pass register() props through. */
export function PhoneInput(props: React.ComponentProps<"input"> & { invalid?: boolean }) {
  const { invalid, ...rest } = props;
  return (
    <div
      className={`flex overflow-hidden rounded-xl border bg-warm-white transition-colors focus-within:border-mint ${
        invalid ? "border-red-400" : "border-stone/20"
      }`}
    >
      <span className="flex items-center border-r border-stone/20 bg-parchment px-3 text-sm text-stone">
        +91
      </span>
      <input
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        maxLength={10}
        placeholder="98765 43210"
        className="w-full bg-transparent px-4 py-2.5 font-sans text-sm text-ink focus:outline-none"
        {...rest}
      />
    </div>
  );
}

export function SuccessCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="status" className="rounded-3xl bg-mint-pale p-8 text-center ring-1 ring-mint/30">
      <CheckCircle2 className="mx-auto h-12 w-12 text-mint-dark" aria-hidden />
      <h3 className="mt-4 text-xl font-bold">{title}</h3>
      <div className="mt-2 text-sm text-stone">{children}</div>
    </div>
  );
}

export function ErrorBanner({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <AlertCircle className="h-5 w-5 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}
