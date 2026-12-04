"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, Github, Layers, Play } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { type Project, projects as defaultProjects, getCategories } from "@/lib/projects";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* WorkProjects — category filter + perfectly aligned project grid.    */
/* Clicking a category shows only projects in that category.           */
/* Data-driven: append to `projects` to add more; categories auto-     */
/* derive.                                                             */
/* ------------------------------------------------------------------ */

export function WorkProjects({ projects = defaultProjects }: { projects?: Project[] }) {
  const categories = React.useMemo(() => getCategories(projects), [projects]);
  const [active, setActive] = React.useState<string>("All");

  const filtered = React.useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category.toLowerCase() === active.toLowerCase()),
    [projects, active]
  );

  return (
    <div>
      {/* Category filter bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {categories.map((cat) => {
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.category.toLowerCase() === cat.toLowerCase()).length;
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={isActive}
              className={cn(
                "inline-flex items-center gap-2 rounded-pill border px-4 py-2 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out-quart hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:shadow-focus",
                isActive
                  ? "border-transparent bg-brand-gradient text-white shadow-card"
                  : "border-border bg-background text-text-secondary hover:border-brand hover:text-brand"
              )}
            >
              {cat}
              <span
                className={cn(
                  "nums-tabular rounded-pill px-1.5 text-xs",
                  isActive ? "bg-white/20 text-white" : "bg-surface text-text-muted"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Result count (screen readers + clarity) */}
      <p className="mt-4 text-center text-sm text-text-muted" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        {active !== "All" ? ` in ${active}` : ""}
      </p>

      {/* Perfectly aligned grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-border p-12 text-center">
          <p className="font-display text-lg font-semibold text-text-primary">No projects in this category yet.</p>
          <p className="mt-1 text-sm text-text-muted">Add one to the `projects` list and it will appear here.</p>
        </div>
      ) : (
        <Reveal key={active} stagger staggerChildren={0.06} className="mt-10 grid auto-rows-fr grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const primaryUrl = p.url ?? p.videoUrl ?? p.sourceUrl;
            const isVideo = !p.url && !!p.videoUrl;
            const isSource = !p.url && !p.videoUrl && !!p.sourceUrl;
            return (
              <RevealChild key={p.slug} className="h-full">
                <Card className="group flex h-full flex-col overflow-hidden p-0">
                  {/* image */}
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-surface">
                    <Image
                      src={p.image}
                      alt={p.imageAlt ?? `${p.name} preview`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out-quart group-hover:scale-[1.03]"
                    />
                    <Badge tone="brand" className="absolute left-3 top-3 shadow-card">
                      {p.category}
                    </Badge>
                  </div>

                  {/* body */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-h4 font-semibold text-text-primary">{p.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">{p.description}</p>

                    {/* actions pinned to bottom for perfect alignment */}
                    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-4">
                      {primaryUrl && (
                        <a
                          href={primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:shadow-focus"
                        >
                          {isVideo ? (
                            <Play className="h-4 w-4" aria-hidden="true" />
                          ) : isSource ? (
                            <Github className="h-4 w-4" aria-hidden="true" />
                          ) : null}
                          {p.urlLabel ?? (isVideo ? "Watch demo" : isSource ? "Source" : "Live site")}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {p.url && p.sourceUrl && (
                        <a
                          href={p.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-muted transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          Source
                        </a>
                      )}
                    </div>
                  </div>
                </Card>
              </RevealChild>
            );
          })}
        </Reveal>
      )}

      {/* footnote: how to add more */}
      <p className="mx-auto mt-10 flex max-w-md items-center justify-center gap-2 text-center text-xs text-text-muted">
        <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Add more projects anytime in <code className="rounded bg-surface px-1.5 py-0.5 font-mono">lib/projects.ts</code>; categories update automatically.
      </p>
    </div>
  );
}
