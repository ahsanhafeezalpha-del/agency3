import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { Stat } from "@/components/ui/Stat";
import { stats } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Stats band — 4 stats on surface background, tabular numerals.       */
/* ------------------------------------------------------------------ */

export function StatsBand() {
  return (
    <section aria-label="Key metrics" className="border-y border-border bg-surface py-14">
      <div className="container-page">
        <Reveal stagger staggerChildren={0.08} className="grid grid-cols-2 gap-8 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <RevealChild key={stat.label}>
              <Stat value={stat.value} accent={stat.accent} label={stat.label} />
            </RevealChild>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
