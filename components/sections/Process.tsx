import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Process — 4 numbered steps: Discover → Design → Build → Scale,      */
/* with a connecting line.                                             */
/* ------------------------------------------------------------------ */

export function Process() {
  return (
    <section id="process" className="bg-surface py-section" aria-label="Our process">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="How we work"
            title={
              <>
                A repeatable engine, <span className="text-gradient">not a guessing game.</span>
              </>
            }
            subtitle="Four phases, tight feedback loops, weekly demos. You always know what's shipping and why."
          />
        </Reveal>

        <Reveal stagger className="relative mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-transparent via-border-strong to-transparent lg:block"
          />

          {processSteps.map((step) => (
            <RevealChild key={step.step}>
              <div className="relative rounded-xl border border-border bg-background p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-out-quart hover:-translate-y-1 hover:border-brand hover:shadow-elevated">
                <span className="nums-tabular inline-flex h-14 w-14 items-center justify-center rounded-full border border-brand-soft bg-brand-soft font-display text-lg font-bold text-brand">
                  {step.step}
                </span>
                <h3 className="mt-5 text-h4 font-display font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{step.description}</p>
              </div>
            </RevealChild>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
