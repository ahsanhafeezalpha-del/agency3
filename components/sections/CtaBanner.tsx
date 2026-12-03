import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

/* ------------------------------------------------------------------ */
/* CTA banner — brand gradient background, big white headline,         */
/* white button.                                                       */
/* ------------------------------------------------------------------ */

export function CtaBanner() {
  return (
    <section className="py-section" aria-label="Call to action">
      <div className="container-page">
        <Reveal>
          <div className="bg-brand-gradient relative overflow-hidden rounded-[var(--radius-xl)] px-8 py-16 text-center shadow-elevated sm:px-12">
            {/* decorative glows */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-black/10 blur-3xl" />

            <h2 className="relative mx-auto max-w-2xl text-display font-display font-bold text-white">
              Let's build something people remember.
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85">
              Tell us about your project. We'll reply within one business day with a clear plan,
              honest timeline and no obligation.
            </p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-white px-8 text-base font-semibold text-brand shadow-card transition-transform duration-200 ease-out-quart hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:shadow-focus"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex h-12 items-center justify-center rounded-pill border border-white/40 px-8 text-base font-semibold text-white transition-colors duration-200 hover:bg-white/10 hover:border-white focus-visible:outline-none focus-visible:shadow-focus"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
