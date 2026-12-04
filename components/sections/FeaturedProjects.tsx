import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkProjects } from "@/components/sections/WorkProjects";
import { projects } from "@/lib/projects";

/* Home section: replaces the old "Results you can measure" case studies block
 * with the real projects list (categorized/filterable via WorkProjects). */
export function FeaturedProjects() {
  return (
    <section id="work" className="py-section" aria-label="Projects">
      <div className="container-page">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our work"
            title={
              <>
                Projects we&apos;ve <span className="text-gradient">shipped.</span>
              </>
            }
            subtitle={`${projects.length} projects across ${new Set(projects.map((p) => p.category)).size} categories. Filter by category to explore what we&apos;ve built.`}
            className="max-w-2xl"
          />
          <Link
            href="/work"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            All projects
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-12">
          <WorkProjects projects={projects} />
        </div>
      </div>
    </section>
  );
}
