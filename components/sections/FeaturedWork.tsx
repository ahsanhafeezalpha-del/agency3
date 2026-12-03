import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudies } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Featured work / case studies — 3 large cards, mockup, tags, metrics */
/* ------------------------------------------------------------------ */

export function FeaturedWork() {
  return (
    <section id="work" className="py-section" aria-label="Featured case studies">
      <div className="container-page">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Results you can <span className="text-gradient">measure.</span>
              </>
            }
            subtitle="Real brands. Real numbers. Here's what happens when premium craft meets rigorous measurement."
            className="max-w-2xl"
          />
          <Link
            href="/work"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            All case studies
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal stagger className="mt-12 grid gap-8 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <RevealChild key={study.slug}>
              <Card className="group flex h-full flex-col overflow-hidden p-0">
                <Link href={`/work/${study.slug}`} className="block" aria-label={`${study.title} — case study`}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    <Image
                      src={study.image}
                      alt={study.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out-quart group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="brand">{study.industry}</Badge>
                    <span className="text-xs font-medium text-text-muted">{study.client} · {study.year}</span>
                  </div>
                  <h3 className="mt-4 text-h4 font-display font-semibold">
                    <Link href={`/work/${study.slug}`} className="transition-colors hover:text-brand">
                      {study.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">{study.summary}</p>

                  {/* tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <Badge key={tag} tone="surface">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* metrics */}
                  <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-5">
                    {study.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="sr-only">{m.label}</dt>
                        <dd className="nums-tabular font-display text-lg font-bold text-text-primary">{m.value}</dd>
                        <p className="text-xs text-text-muted">{m.label}</p>
                      </div>
                    ))}
                  </dl>

                  <Link
                    href={`/work/${study.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                  >
                    Read case study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            </RevealChild>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
