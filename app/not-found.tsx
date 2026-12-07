import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">This page isn&apos;t plugged in</h1>
      <p className="mt-4 max-w-md text-stone">
        The page you&apos;re looking for has moved or doesn&apos;t exist.
      </p>
      <div className="mt-8 flex gap-3">
        <Button href="/" variant="cta">
          Back to home
        </Button>
        <Button href="/contact" variant="ghost">
          Contact us
        </Button>
      </div>
    </section>
  );
}
