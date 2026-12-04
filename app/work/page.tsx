import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies from diggittale: brand rebuilds, Next.js web apps, headless commerce and growth systems with measurable results.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="py-section">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Our work"
            title={
              <>
                Results you can <span className="text-gradient">measure.</span>
              </>
            }
            subtitle="A selection of recent engagements across fintech, commerce and SaaS. Full breakdowns, numbers included."
            align="center"
          />
        </Reveal>

        <Reveal stagger className="mt-14 grid gap-8 lg:grid-cols-3">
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
                  <h2 className="mt-4 text-h4 font-display font-semibold">
                    <Link href={`/work/${study.slug}`} className="transition-colors hover:text-brand">
                      {study.title}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">{study.summary}</p>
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

        <Reveal className="mt-16 rounded-xl border border-border bg-surface p-10 text-center">
          <h2 className="text-h3 font-display font-bold">Have a project in mind?</h2>
          <p className="mx-auto mt-3 max-w-xl text-text-secondary">
            We take on a small number of partners each quarter. Let's see if it's a fit.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-brand-gradient px-8 text-base font-semibold text-white shadow-card transition-transform duration-200 ease-out-quart hover:scale-[1.02] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:shadow-focus"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
