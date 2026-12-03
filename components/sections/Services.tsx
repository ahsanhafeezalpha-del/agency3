import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Services grid — 6 cards, Lucide icons; hover lifts card, icon      */
/* turns brand blue.                                                   */
/* ------------------------------------------------------------------ */

export function Services() {
  return (
    <section id="services" className="py-section" aria-label="Our services">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Six disciplines. <span className="text-gradient">One standard.</span>
              </>
            }
            subtitle="From first strategy sketch to production deploy and beyond, we deliver premium, measurable work across every layer of your digital presence."
            className="max-w-2xl"
          />
        </Reveal>

        <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <RevealChild key={service.slug}>
                <Card className="group h-full p-7">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors duration-300 ease-out-quart group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 id={`service-${service.slug}`} className="mt-5 text-h4 font-display font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-brand">{service.short}</p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{service.description}</p>
                  <ul className="mt-4 space-y-2" aria-label={`${service.title} includes`}>
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services#${service.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Card>
              </RevealChild>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
