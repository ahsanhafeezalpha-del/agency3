import Image from "next/image";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Testimonials — 3-card grid with avatar, name, role.                 */
/* ------------------------------------------------------------------ */

export function Testimonials() {
  return (
    <section className="py-section" aria-label="Client testimonials">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Kind words"
            title={
              <>
                Trusted by teams that <span className="text-gradient">ship fast.</span>
              </>
            }
            align="center"
          />
        </Reveal>

        <Reveal stagger className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <RevealChild key={t.name}>
              <Card className="flex h-full flex-col p-7" interactive={false}>
                <Quote className="h-7 w-7 text-brand-soft" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-text-primary">
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <Image
                    src={t.avatar}
                    alt={`${t.name}, ${t.role} at ${t.company}`}
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full border border-border object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                    <p className="text-xs text-text-muted">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </figcaption>
              </Card>
            </RevealChild>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
