import { ArrowRight, Play, Sparkles, TrendingUp, Users, Wallet, Zap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/* ------------------------------------------------------------------ */
/* Hero — centered headline, key phrase in brand gradient, dual CTAs,  */
/* floating dashboard-style mockup card on a gradient-mesh backdrop.   */
/* ------------------------------------------------------------------ */

const kpis = [
  { icon: TrendingUp, label: "Revenue", value: "$1.24M", delta: "+18.4%", up: true },
  { icon: Users, label: "Active users", value: "42,108", delta: "+9.2%", up: true },
  { icon: Wallet, label: "Conversion", value: "3.8%", delta: "+0.6pt", up: true },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-section" aria-labelledby="hero-heading">
      {/* gradient mesh backdrop */}
      <div className="bg-brand-mesh pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-gradient-to-b from-brand-soft/60 to-transparent"
        aria-hidden="true"
      />

      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Badge tone="brand" className="mb-6">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Trusted by 200+ brands building fintech-grade experiences
            </Badge>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 id="hero-heading" className="text-display font-display font-bold text-text-primary">
              We build premium digital experiences that{" "}
              <span className="text-gradient">earn trust</span> and{" "}
              <span className="text-gradient">convert</span>.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl">
              AgencyFour is a creative and engineering studio. We ship fast, accessible,
              conversion-optimized websites, brands and growth systems — with fintech-grade craft.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/work" variant="secondary" size="lg">
              <Play className="h-4 w-4" aria-hidden="true" />
              View Our Work
            </Button>
          </Reveal>

          <Reveal delay={0.3} className="mt-5 flex items-center justify-center gap-2 text-sm text-text-muted">
            <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
            No long contracts. First sprint ships in two weeks.
          </Reveal>
        </div>

        {/* Floating dashboard-style mockup card */}
        <Reveal delay={0.38} className="mx-auto mt-14 max-w-4xl">
          <div className="relative rounded-xl border border-border bg-elevated p-3 shadow-elevated sm:p-4">
            <div className="rounded-lg border border-border bg-surface p-5 sm:p-6">
              {/* window chrome */}
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-danger/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
                </div>
                <span className="rounded-pill border border-border bg-background px-3 py-1 text-xs font-medium text-text-muted">
                  app.agencyfour.example/dashboard
                </span>
                <span className="text-xs font-medium text-success">● Live</span>
              </div>

              {/* KPI row */}
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {kpis.map((kpi) => (
                  <div key={kpi.label} className="rounded-lg border border-border bg-background p-4 shadow-card">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-text-muted">{kpi.label}</span>
                      <kpi.icon className="h-4 w-4 text-brand" aria-hidden="true" />
                    </div>
                    <p className="nums-tabular mt-2 font-display text-2xl font-bold text-text-primary">{kpi.value}</p>
                    <p className="mt-1 text-xs font-medium text-success">{kpi.delta} this month</p>
                  </div>
                ))}
              </div>

              {/* chart */}
              <div className="mt-4 rounded-lg border border-border bg-background p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-text-primary">Revenue trend</span>
                  <span className="text-xs text-text-muted">Last 30 days</span>
                </div>
                <svg viewBox="0 0 600 120" className="mt-3 h-24 w-full" role="img" aria-label="Revenue trend chart rising steadily">
                  <defs>
                    <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 96 L50 88 L100 92 L150 70 L200 74 L250 58 L300 62 L350 44 L400 50 L450 32 L500 38 L550 20 L600 24 L600 120 L0 120 Z"
                    fill="url(#heroChartFill)"
                  />
                  <path
                    d="M0 96 L50 88 L100 92 L150 70 L200 74 L250 58 L300 62 L350 44 L400 50 L450 32 L500 38 L550 20 L600 24"
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
