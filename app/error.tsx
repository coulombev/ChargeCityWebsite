"use client";

import { AlertCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
      <AlertCircle className="h-12 w-12 text-mint" aria-hidden />
      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">Something went wrong</h1>
      <p className="mt-3 max-w-md text-stone">
        This page didn&apos;t load properly. Try again, or head back to the home page.
      </p>
      <div className="mt-8 flex gap-3">
        <Button variant="cta" onClick={reset}>
          Try again
        </Button>
        <Button href="/" variant="ghost">
          Go home
        </Button>
      </div>
    </section>
  );
}
