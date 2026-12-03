import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Premium digital agency services: web design, web development, brand identity, growth marketing, product engineering and cloud infrastructure. Fintech-grade craft, measurable results.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="py-section">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                Six disciplines. <span className="text-gradient">One standard of craft.</span>
              </>
            }
            subtitle="We don't sell deliverables; we sell outcomes. Every engagement pairs premium design with production-grade engineering and honest measurement."
            align="center"
            className="max-w-3xl"
          />
        </Reveal>

        <div className="mt-16 space-y-20">
          {services.map((service, i) => {
            const Icon = service.icon;
            const flip = i % 2 === 1;
            const anchor = service.title.toLowerCase().replace(/[^a-z]+/g, "-");
            return (
              <section key={service.slug} id={service.slug} aria-labelledby={`svc-${service.slug}`} className="scroll-mt-24">
                <Reveal className="grid items-center gap-10 lg:grid-cols-2">
                  <div className={flip ? "lg:order-2" : ""}>
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 id={`svc-${service.slug}`} className="mt-2 text-h2 font-display font-bold">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-lg font-medium text-brand">{service.short}</p>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">{service.description}</p>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                    >
                      Start this engagement
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <Card className={`p-8 ${flip ? "lg:order-1" : ""}`} interactive={false}>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-text-muted">What's included</h3>
                    <ul className="mt-5 space-y-3">
                      {service.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-sm text-text-primary">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              </section>
            );
          })}
        </div>

        {/* bottom CTA */}
        <Reveal className="mt-24 rounded-xl border border-border bg-surface p-10 text-center">
          <h2 className="text-h3 font-display font-bold">Not sure which service you need?</h2>
          <p className="mx-auto mt-3 max-w-xl text-text-secondary">
            Most premium projects blend two or three disciplines. Tell us the outcome you want; we'll scope the rest.
          </p>
          <Button href="/contact" size="lg" className="mt-6">
            Book a scoping call
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Reveal>
      </div>
    </div>
  );
}
