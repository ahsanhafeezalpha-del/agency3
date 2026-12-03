/**
 * Site content: services, case studies, stats, testimonials, process steps,
 * blog posts, trusted-by logos. All copy is realistic premium agency writing —
 * no placeholder text.
 */

import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Cloud,
  Code2,
  Megaphone,
  Palette,
  Rocket,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  bullets: string[];
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    slug: "web-design",
    title: "Web Design",
    short: "Premium, conversion-focused interfaces",
    description:
      "We design pixel-precise, mobile-first websites that earn trust in seconds and convert demand. Every layout is engineered around your brand, your content and your users — not a template.",
    bullets: [
      "Brand-aligned UI systems with light & dark modes",
      "Conversion-rate optimized landing pages",
      "WCAG 2.2 AA accessibility from day one",
      "Interactive prototypes before a line of code",
    ],
    icon: Palette,
  },
  {
    slug: "web-development",
    title: "Web Development",
    short: "Fast, robust, scalable Next.js builds",
    description:
      "Production-grade React and Next.js applications with Core Web Vitals built in. We ship clean, typed, tested code your team can own and extend — no hand-off spaghetti.",
    bullets: [
      "Next.js App Router + TypeScript",
      "Edge-ready, sub-second load times",
      "CMS integration: Sanity, Contentful, headless Shopify",
      "Automated testing & CI/CD pipelines",
    ],
    icon: Code2,
  },
  {
    slug: "brand-identity",
    title: "Brand Identity",
    short: "Memorable systems, not just logos",
    description:
      "Fintech-grade brand systems: strategy, naming, logo, typography, color, motion and voice. A complete identity kit that holds together across web, product and print.",
    bullets: [
      "Positioning & brand strategy workshops",
      "Logo + full visual identity system",
      "Brand guidelines & component kits",
      "Naming, messaging & tone of voice",
    ],
    icon: Megaphone,
  },
  {
    slug: "growth-marketing",
    title: "Growth Marketing",
    short: "Paid, organic and lifecycle engines",
    description:
      "Data-driven acquisition and retention. We build measurable growth systems across paid, SEO, content and email — then iterate weekly on what actually moves revenue.",
    bullets: [
      "Paid media: Google, Meta, LinkedIn",
      "Technical SEO & content strategy",
      "Lifecycle email & marketing automation",
      "Attribution modeling & analytics",
    ],
    icon: Rocket,
  },
  {
    slug: "product-engineering",
    title: "Product Engineering",
    short: "SaaS and internal tools, end to end",
    description:
      "We co-build digital products: research, UX, architecture, engineering and launch. From MVP to scale, our squads ship alongside yours with shared ownership of outcomes.",
    bullets: [
      "Product discovery & roadmapping",
      "Design systems & component libraries",
      "API design & integrations",
      "Analytics, experiments & iteration",
    ],
    icon: BarChart3,
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    short: "Reliable, secure, observable platforms",
    description:
      "Cloud-native infrastructure on Vercel, AWS and GCP. We automate deployments, harden security and build observability so your product stays fast and your team sleeps well.",
    bullets: [
      "Infrastructure as code (Terraform)",
      "CI/CD & preview environments",
      "Security hardening & SOC 2 readiness",
      "Monitoring, alerting & incident response",
    ],
    icon: Cloud,
  },
];

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  tags: string[];
  metrics: { value: string; label: string }[];
  image: string;
  imageAlt: string;
  year: string;
  challenge: string;
  solution: string;
  results: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "northwind-banking",
    title: "Rebuilding trust for a challenger bank",
    client: "Northwind Bank",
    industry: "Fintech",
    summary:
      "A full rebrand and Next.js rebuild turned a legacy banking site into a conversion engine — lifting sign-ups while cutting load time in half.",
    tags: ["Brand", "Web", "Fintech"],
    metrics: [
      { value: "+143%", label: "account sign-ups" },
      { value: "1.9s", label: "load time" },
      { value: "98", label: "Lighthouse score" },
    ],
    image: "/mockups/case-fintech.svg",
    imageAlt: "Northwind Bank dashboard website mockup",
    year: "2025",
    challenge:
      "Northwind, a fast-growing challenger bank, had a legacy marketing site that undercut its brand: slow pages, inconsistent messaging and a conversion rate below industry benchmarks.",
    solution:
      "We rebuilt the brand system and re-engineered the site on Next.js with a shared component library, strict accessibility and real-time analytics. Positioning was sharpened around trust and simplicity.",
    results: [
      "+143% increase in account sign-ups in the first quarter",
      "Page load time reduced from 4.8s to 1.9s",
      "Lighthouse performance and accessibility scores of 98+",
      "Unified design system now powers marketing and product teams",
    ],
  },
  {
    slug: "meridian-commerce",
    title: "Scaling a DTC storefront to $24M ARR",
    client: "Meridian Goods",
    industry: "E-commerce",
    summary:
      "A headless commerce redesign plus growth system tripled conversion and scaled revenue from $8M to $24M ARR in 18 months.",
    tags: ["E-commerce", "Growth", "Headless"],
    metrics: [
      { value: "3.1×", label: "conversion rate" },
      { value: "$24M", label: "ARR" },
      { value: "-28%", label: "CAC" },
    ],
    image: "/mockups/case-commerce.svg",
    imageAlt: "Meridian Goods storefront mockup",
    year: "2025",
    challenge:
      "Meridian's monolithic storefront couldn't keep up with traffic spikes, and its paid spend was rising with no clear attribution. The team needed a platform and a growth engine.",
    solution:
      "We moved to a headless Shopify + Next.js architecture, rebuilt the product pages for conversion, and launched a full attribution and lifecycle email system.",
    results: [
      "Conversion rate lifted from 0.9% to 2.8%",
      "ARPU up 22% after product-page rework",
      "CAC down 28% through attribution-driven spend",
      "99.98% uptime during Black Friday peak",
    ],
  },
  {
    slug: "apex-saas-launch",
    title: "0 → 10k users in 90 days",
    client: "Apex Labs",
    industry: "SaaS",
    summary:
      "Brand, product website and launch growth program for a B2B SaaS startup — 10k activated users in their first quarter.",
    tags: ["SaaS", "Brand", "Launch"],
    metrics: [
      { value: "10K", label: "activated users" },
      { value: "+412%", label: "organic traffic" },
      { value: "34%", label: "free→paid" },
    ],
    image: "/mockups/case-saas.svg",
    imageAlt: "Apex Labs SaaS landing page mockup",
    year: "2024",
    challenge:
      "Apex had a great product but no brand presence, no website and no repeatable acquisition. The founders needed a complete go-to-market foundation before launch.",
    solution:
      "We built brand identity, a high-converting website, a launch content engine and a paid + SEO acquisition playbook, then ran the launch sprint with the team.",
    results: [
      "10,000 activated users in 90 days",
      "Organic traffic +412% quarter over quarter",
      "34% free-to-paid conversion on the trial funnel",
      "Repeatable acquisition system handed to the in-house team",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */

export interface Stat {
  value: string;
  label: string;
  accent?: string; // blue accent suffix, e.g. `500+` => value "500", accent "+"
}

export const stats: Stat[] = [
  { value: "250", accent: "+", label: "Projects delivered" },
  { value: "98", accent: "%", label: "Client retention" },
  { value: "12", accent: "+", label: "Years shipping" },
  { value: "40", accent: "M", label: "End users reached" },
];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We dig into your goals, users and data. A sharp brief, honest constraints and a clear success metric before we open any design tool.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We prototype fast and validate early. Pixel-precise systems, motion specs and accessibility reviews — you see the product before it's built.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Typed, tested, reviewed code shipped in short cycles. Real environments, real data, weekly demos. No black boxes, no surprise rewrites.",
  },
  {
    step: "04",
    title: "Scale",
    description:
      "Launch with instrumentation, then iterate on real usage. We hand over docs, training and monitoring so growth never stalls.",
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "AgencyFour rebuilt our brand and site in ten weeks, and sign-ups doubled in a quarter. The craft is fintech-grade — everything feels deliberate.",
    name: "Priya Anand",
    role: "CEO",
    company: "Northwind Bank",
    avatar: "/logos/avatar-1.svg",
  },
  {
    quote:
      "The team ships weekly, communicates brutally honestly, and owns outcomes, not just deliverables. Our conversion rate hasn't been this good since launch.",
    name: "Marcus Bell",
    role: "Head of Growth",
    company: "Meridian Goods",
    avatar: "/logos/avatar-2.svg",
  },
  {
    quote:
      "They built our entire go-to-market in 90 days. What used to take our team six months now runs on a system that keeps compounding.",
    name: "Elena Rossi",
    role: "Founder",
    company: "Apex Labs",
    avatar: "/logos/avatar-3.svg",
  },
];

/* ------------------------------------------------------------------ */
/* Trusted-by logos                                                    */
/* ------------------------------------------------------------------ */

export interface ClientLogo {
  name: string;
  src: string;
}

export const clientLogos: ClientLogo[] = [
  { name: "Northwind Bank", src: "/logos/northwind.svg" },
  { name: "Meridian Goods", src: "/logos/meridian.svg" },
  { name: "Apex Labs", src: "/logos/apex.svg" },
  { name: "Helix Systems", src: "/logos/helix.svg" },
  { name: "Cedar & Co", src: "/logos/cedar.svg" },
  { name: "Lumen Health", src: "/logos/lumen.svg" },
  { name: "Orbit Freight", src: "/logos/orbit.svg" },
  { name: "Vantage Group", src: "/logos/vantage.svg" },
];

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: { name: string; role: string; avatar: string };
  date: string; // ISO
  readingTime: string;
  image: string;
  imageAlt: string;
  body: string[]; // paragraphs
}

export const blogPosts: BlogPost[] = [
  {
    slug: "design-systems-that-scale",
    title: "Design systems that scale: lessons from 40 shipped products",
    excerpt:
      "Most design systems die because they're built before they're needed. Here's the pragmatic path we take — tokens, governance and adoption — without slowing anyone down.",
    category: "Design Systems",
    author: { name: "Priya Anand", role: "Design Director", avatar: "/logos/avatar-1.svg" },
    date: "2026-11-12",
    readingTime: "8 min read",
    image: "/mockups/blog-design-systems.svg",
    imageAlt: "Abstract design system token grid",
    body: [
      "A design system is not a component library. It's a shared vocabulary: tokens, patterns, rationale and — most importantly — a social contract about who can change what.",
      "We start with a small, proven core: color, type, spacing, radius, shadow and motion tokens mapped to CSS variables. Everything downstream consumes tokens; no hardcoded values sneak into components. That single discipline removes 80% of drift.",
      "Governance beats volume. A tiny core with clear contribution rules outperforms a 400-component cathedral nobody trusts. Version semantically, document intent, and ship a migration guide with every breaking change.",
      "Adoption is a product problem. If using the system is slower than rolling your own, teams will roll their own. Ship codemods, pair with teams on first adoption, and measure drift in CI.",
    ],
  },
  {
    slug: "technical-seo-for-2026",
    title: "Technical SEO for 2026: the checklist that actually moves rankings",
    excerpt:
      "Core Web Vitals, structured data, crawl budget, AI-era indexing — a practical, no-fluff technical SEO checklist for teams shipping on Next.js.",
    category: "Growth",
    author: { name: "Marcus Bell", role: "Head of Growth", avatar: "/logos/avatar-2.svg" },
    date: "2026-10-28",
    readingTime: "11 min read",
    image: "/mockups/blog-seo.svg",
    imageAlt: "Search results and performance chart illustration",
    body: [
      "Most 'SEO problems' are engineering problems. If a page can't be crawled, rendered, or read in under two seconds, no amount of content will save it.",
      "Start with the fundamentals: server-rendered HTML, stable URLs, canonical tags, clean sitemaps, and a robots policy that doesn't block your own CSS/JS. Next.js gives you all of this — you just have to not fight it.",
      "Then Core Web Vitals: LCP under 2.5s, INP under 200ms, CLS under 0.1. Ship next/image, font preloading with size-adjust fallbacks, and reserve space for every async block.",
      "Structured data (JSON-LD) for Organization, Product, Article and BreadcrumbList is now table stakes, and answer engines read it. Finally, measure: crawl logs, Search Console, and a weekly regression check.",
    ],
  },
  {
    slug: "nextjs-app-router-playbook",
    title: "The Next.js App Router playbook we use on every client build",
    excerpt:
      "Server components by default, thoughtful client islands, streaming, caching discipline and metadata — our opinionated, production-tested structure for Next.js 14+.",
    category: "Engineering",
    author: { name: "Daniel Kim", role: "Lead Engineer", avatar: "/logos/avatar-3.svg" },
    date: "2026-10-04",
    readingTime: "10 min read",
    image: "/mockups/blog-nextjs.svg",
    imageAlt: "Next.js folder structure diagram",
    body: [
      "App Router rewards restraint. Server components are the default; client components ('use client') are leaves — buttons, forms, carousels — not layouts.",
      "Colocate everything per route, keep data fetching on the server, and cache deliberately. Know the difference between static, dynamic and revalidated, and decide per route.",
      "Streaming with Suspense keeps shells instant while data resolves. Skeletons match final layout so nothing shifts.",
      "Metadata API per route, a sitemap, robots, and OpenGraph everywhere. Types for everything. And a CI pipeline that typechecks, lints, builds and runs Playwright smoke tests.",
    ],
  },
  {
    slug: "conversion-rate-optimization",
    title: "CRO without the cargo cult: what we test and what we ignore",
    excerpt:
      "Button color isn't your bottleneck. A field guide to conversion testing that separates real lift from noise — with sample sizes, guardrails and honest expectations.",
    category: "Growth",
    author: { name: "Marcus Bell", role: "Head of Growth", avatar: "/logos/avatar-2.svg" },
    date: "2026-09-19",
    readingTime: "9 min read",
    image: "/mockups/blog-cro.svg",
    imageAlt: "A/B test results dashboard",
    body: [
      "Everyone wants a 'magic test'. There isn't one. Real CRO starts with diagnosis: where do users drop, what do they say, what does the data say?",
      "Test high-leverage things: message-market match, page structure, offer clarity, friction in forms. Don't test button color until the structure converts.",
      "Power your tests. Under-powered A/B tests manufacture false positives. Define a primary metric, a minimum detectable effect, and a stopping rule up front.",
      "Guardrails matter. Watch revenue per visitor, not just conversion. A variant that converts more people at lower value is not a win.",
    ],
  },
  {
    slug: "brand-for-fintech",
    title: "Brand for fintech-grade trust: designing credibility you can measure",
    excerpt:
      "Clean isn't the same as trustworthy. The signals — typography, numerals, proof, restraint — that make a financial brand feel safe.",
    category: "Brand",
    author: { name: "Priya Anand", role: "Design Director", avatar: "/logos/avatar-1.svg" },
    date: "2026-09-02",
    readingTime: "7 min read",
    image: "/mockups/blog-brand.svg",
    imageAlt: "Color palette and typography specimen",
    body: [
      "Trust in financial products isn't a feeling, it's a set of observable signals. Consistent type, tabular numerals, sober palettes, plenty of whitespace.",
      "A navy-not-black ink, one confident brand blue, restrained accents. Gradients as highlights, not wallpaper.",
      "Show proof: real numbers, real customers, honest states — including errors. Fintech users punish vagueness.",
      "Voice matters as much as visuals. Precise, calm, never breathless. Say exactly what happened, and what happens next.",
    ],
  },
  {
    slug: "motion-that-respects-users",
    title: "Motion that respects users: animation guidelines for premium web",
    excerpt:
      "Scroll reveals are easy to overdo. Our motion system — durations, easing, stagger, reduced-motion — that adds polish without costing performance or accessibility.",
    category: "Design",
    author: { name: "Daniel Kim", role: "Lead Engineer", avatar: "/logos/avatar-3.svg" },
    date: "2026-08-14",
    readingTime: "6 min read",
    image: "/mockups/blog-motion.svg",
    imageAlt: "Animation timeline diagram",
    body: [
      "Motion should communicate, not decorate. 200–400ms, ease-out cubic-bezier(0.22, 1, 0.36, 1), transform/opacity only.",
      "Stagger children by 60–80ms. Reveal once on scroll-in; don't re-animate on every viewport change.",
      "Always honor prefers-reduced-motion — collapse to opacity or nothing. Motion must never be the only way information is conveyed.",
      "Keep animations off the main thread. No layout thrashing; no animating width/height/top/left.",
    ],
  },
];
