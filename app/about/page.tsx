import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Heart, Target, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stat } from "@/components/ui/Stat";
import { stats, processSteps } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "diggittale is a premium digital agency blending design craft and production-grade engineering. We build brands and digital products that earn trust and measurable results.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Target,
    title: "Outcomes over output",
    description: "We don't bill hours for activity. We're accountable for measurable results and would rather say no than oversell.",
  },
  {
    icon: Heart,
    title: "Craft you can feel",
    description: "Fintech-grade attention to detail: typography, spacing, motion, accessibility. Premium work shouldn't need a disclaimer.",
  },
  {
    icon: Users,
    title: "Honest partnership",
    description: "We push back when it's right, surface risk early, and keep you in the loop. No black boxes, no surprise invoices.",
  },
  {
    icon: Award,
    title: "Built to last",
    description: "Clean, documented, typed code and systems your team can own. We hand over knowledge, not dependency.",
  },
];

const team = [
  { name: "Priya Anand", role: "Co-founder & Design Director", avatar: "/logos/avatar-1.svg" },
  { name: "Marcus Bell", role: "Co-founder & Head of Growth", avatar: "/logos/avatar-2.svg" },
  { name: "Daniel Kim", role: "Lead Engineer", avatar: "/logos/avatar-3.svg" },
];

export default function AboutPage() {
  return (
    <div className="py-section">
      <div className="container-page">
        {/* Intro */}
        <Reveal>
          <SectionHeading
            eyebrow="About us"
            title={
              <>
                A studio that builds for <span className="text-gradient">trust</span>, not applause.
              </>
            }
            subtitle={`${siteConfig.name} pairs premium design craft with production-grade engineering. We work with ambitious companies who want digital presence that earns trust and moves revenue — and we care about the team we hand it to.`}
            align="center"
            className="max-w-3xl"
          />
        </Reveal>

        {/* Story */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Badge tone="brand" className="mb-4">Our story</Badge>
            <h2 className="text-h2 font-display font-bold">Craft and rigor, in the same room.</h2>
            <p className="mt-4 leading-relaxed text-text-secondary">
              {siteConfig.name} started in 2014 with a simple belief: premium digital work shouldn't require choosing
              between beauty and rigor. Too many agencies shipped pretty sites that couldn't convert; too many
              development shops shipped functional sites that looked like they were made in 2010.
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              We built a studio that refuses the trade-off. Senior designers and engineers work in the same squads,
              ship in short cycles, and measure what matters. The result: fintech-grade interfaces that are also
              genuinely fast, accessible and conversion-optimized.
            </p>
          </Reveal>

          <Reveal delay={0.1} stagger staggerChildren={0.07} className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <RevealChild key={s.label}>
                <Card className="p-6" interactive={false}>
                  <Stat value={s.value} accent={s.accent} label={s.label} />
                </Card>
              </RevealChild>
            ))}
          </Reveal>
        </div>

        {/* Values */}
        <section aria-label="Our values" className="mt-24">
          <Reveal>
            <SectionHeading eyebrow="What we believe" title="Principles that don't get negotiated." align="center" className="max-w-2xl" />
          </Reveal>
          <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <RevealChild key={v.title}>
                <Card className="h-full p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <v.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-h4 font-display font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{v.description}</p>
                </Card>
              </RevealChild>
            ))}
          </Reveal>
        </section>

        {/* Process */}
        <section id="process" aria-label="Our process" className="mt-24 scroll-mt-24">
          <Reveal>
            <SectionHeading eyebrow="How we work" title="A repeatable engine." align="center" />
          </Reveal>
          <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <RevealChild key={step.step}>
                <Card className="h-full p-6" interactive={false}>
                  <span className="nums-tabular font-display text-2xl font-bold text-brand">{step.step}</span>
                  <h3 className="mt-3 text-h4 font-display font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{step.description}</p>
                </Card>
              </RevealChild>
            ))}
          </Reveal>
        </section>

        {/* Team */}
        <section aria-label="Team" className="mt-24">
          <Reveal>
            <SectionHeading eyebrow="The team" title="Senior people, every engagement." align="center" />
          </Reveal>
          <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-3">
            {team.map((member) => (
              <RevealChild key={member.name}>
                <Card className="p-6 text-center" interactive={false}>
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    width={80}
                    height={80}
                    className="mx-auto h-20 w-20 rounded-full border border-border"
                    loading="lazy"
                  />
                  <h3 className="mt-4 font-display font-semibold">{member.name}</h3>
                  <p className="mt-1 text-sm text-text-muted">{member.role}</p>
                </Card>
              </RevealChild>
            ))}
          </Reveal>
        </section>

        {/* Careers */}
        <section id="careers" aria-label="Careers" className="scroll-mt-24">
        <Reveal className="mt-24">
          <div className="rounded-xl border border-border bg-surface p-10 text-center">
            <h2 className="text-h3 font-display font-bold">Careers at {siteConfig.name}</h2>
            <p className="mx-auto mt-3 max-w-xl text-text-secondary">
              We're a small, senior team that cares about craft and impact. If you love shipping premium work and
              measuring it honestly, we'd like to hear from you.
            </p>
            <Button href={`mailto:${siteConfig.email}?subject=Careers`} variant="secondary" size="lg" className="mt-6">
              Say hello
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <p className="mt-3 text-xs text-text-muted">
              Or see our <Link href="/contact" className="text-brand hover:text-brand-dark">contact page</Link>.
            </p>
          </div>
        </Reveal>
        </section>
      </div>
    </div>
  );
}
