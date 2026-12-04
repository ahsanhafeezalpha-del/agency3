import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkProjects } from "@/components/sections/WorkProjects";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by digiitale across real estate, fitness, food, e-commerce, education, video streaming, AI, mobility, healthcare and gaming.",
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
                Projects we've <span className="text-gradient">shipped.</span>
              </>
            }
            subtitle={`${projects.length} projects across ${new Set(projects.map((p) => p.category)).size} categories. Pick a category to see everything we've built for it.`}
            align="center"
          />
        </Reveal>

        <section aria-label="Projects" className="mt-12">
          <WorkProjects projects={projects} />
        </section>

        {/* Also: deeper case-study breakdowns */}
        <Reveal className="mt-16 rounded-xl border border-border bg-surface p-10 text-center">
          <h2 className="text-h3 font-display font-bold">Want the full story behind a project?</h2>
          <p className="mx-auto mt-3 max-w-xl text-text-secondary">
            See detailed case studies with challenges, solutions and measurable results.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/work/northwind-banking"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-pill border border-border-strong bg-background px-8 text-base font-semibold text-text-primary transition-transform duration-200 ease-out-quart hover:scale-[1.02] hover:-translate-y-0.5 hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:shadow-focus"
            >
              View case studies
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-brand-gradient px-8 text-base font-semibold text-white shadow-card transition-transform duration-200 ease-out-quart hover:scale-[1.02] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:shadow-focus"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
