import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-section text-center">
      <p className="nums-tabular font-display text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-h2 font-display font-bold">This page doesn't exist.</h1>
      <p className="mt-3 max-w-md text-text-secondary">
        The page you're looking for may have moved or never existed. Let's get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/">Back home</Button>
        <Button href="/contact" variant="secondary">Contact us</Button>
      </div>
    </section>
  );
}
