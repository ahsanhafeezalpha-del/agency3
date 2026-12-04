import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) return {};
  return {
    title: `${study.title} — ${study.client}`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: `${study.title} — ${study.client}`,
      description: study.summary,
      type: "article",
      images: [{ url: study.image, alt: study.imageAlt }],
    },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) notFound();

  const others = caseStudies.filter((c) => c.slug !== study.slug);

  return (
    <article className="py-section">
      <div className="container-page">
        <Reveal>
          <Link href="/work" className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-brand">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All work
          </Link>

          <header className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand">{study.industry}</Badge>
              {study.tags.map((t) => (
                <Badge key={t} tone="surface">{t}</Badge>
              ))}
            </div>
            <h1 className="mt-4 text-h1 font-display font-bold">{study.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary">{study.summary}</p>
            <p className="mt-4 text-sm text-text-muted">
              Client: <span className="font-medium text-text-primary">{study.client}</span> · {study.year}
            </p>
          </header>
        </Reveal>

        <Reveal delay={0.1} className="relative mt-10 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface shadow-card">
          <Image src={study.image} alt={study.imageAlt} fill sizes="(min-width: 1200px) 1200px, 100vw" className="object-cover" priority />
        </Reveal>

        {/* Metrics */}
        <Reveal stagger className="mt-10 grid gap-4 sm:grid-cols-3">
          {study.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-border bg-surface p-6 text-center">
              <p className="nums-tabular font-display text-3xl font-bold text-text-primary">
                {m.value}
              </p>
              <p className="mt-1 text-sm text-text-secondary">{m.label}</p>
            </div>
          ))}
        </Reveal>

        {/* Body */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <h2 className="text-h3 font-display font-bold">The challenge</h2>
            <p className="mt-4 leading-relaxed text-text-secondary">{study.challenge}</p>
            <h2 className="mt-8 text-h3 font-display font-bold">Our solution</h2>
            <p className="mt-4 leading-relaxed text-text-secondary">{study.solution}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-xl border border-border bg-elevated p-8 shadow-card">
              <h2 className="text-h4 font-display font-semibold">Results</h2>
              <ul className="mt-5 space-y-3">
                {study.results.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-text-primary">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="mt-6 rounded-xl bg-brand-gradient p-8 text-center text-white shadow-elevated">
              <h2 className="font-display text-h4 font-bold">Want results like these?</h2>
              <p className="mt-2 text-sm text-white/85">Tell us about your project. We reply within one business day.</p>
              <Link
                href="/contact"
                className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-pill bg-white px-6 text-sm font-semibold text-brand transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:shadow-focus"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Other work */}
        <section aria-label="Other case studies" className="mt-20 border-t border-border pt-14">
          <h2 className="text-h3 font-display font-bold">More from {siteConfig.name}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/work/${o.slug}`}
                className="group flex items-center justify-between rounded-xl border border-border bg-elevated p-5 shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-elevated"
              >
                <div>
                  <p className="text-xs font-medium text-text-muted">{o.industry}</p>
                  <p className="mt-1 font-display font-semibold text-text-primary transition-colors group-hover:text-brand">{o.title}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-brand" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
