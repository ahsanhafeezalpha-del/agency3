/**
 * Global site configuration — single source of truth for brand identity,
 * navigation, SEO metadata and contact details.
 */

export const siteConfig = {
  name: "diggittale",
  tagline: "Digital agency crafting premium web, brand & growth systems",
  description:
    "diggittale is a premium digital agency. We design and engineer high-performance websites, brands and growth systems for ambitious companies — built to earn trust, convert demand and scale.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://diggittale.example",
  email: "hello@diggittale.example",
  phone: "+1 (415) 555-0148",
  address: {
    street: "350 Mission Street, Suite 900",
    city: "San Francisco",
    region: "CA",
    postalCode: "94105",
    country: "US",
  },
  socials: {
    twitter: "https://twitter.com",
    linkedin: "https://www.linkedin.com",
    instagram: "https://www.instagram.com",
    dribbble: "https://dribbble.com",
    github: "https://github.com",
  },
  nav: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  footerColumns: [
    {
      title: "Services",
      links: [
        { label: "Web Design", href: "/services#web-design" },
        { label: "Web Development", href: "/services#web-development" },
        { label: "Brand Identity", href: "/services#brand-identity" },
        { label: "Growth Marketing", href: "/services#growth-marketing" },
        { label: "Product Engineering", href: "/services#product-engineering" },
        { label: "Cloud & Infrastructure", href: "/services#cloud-infrastructure" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Work", href: "/work" },
        { label: "Process", href: "/about#process" },
        { label: "Careers", href: "/about#careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "Case Studies", href: "/work" },
        { label: "Design Systems", href: "/blog/design-systems-that-scale" },
        { label: "SEO Playbook", href: "/blog/technical-seo-for-2026" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Cookie Policy", href: "/cookies" },
        { label: "Accessibility", href: "/accessibility" },
      ],
    },
  ],
  keywords: [
    "digital agency",
    "web design",
    "Next.js",
    "brand identity",
    "growth marketing",
    "product engineering",
    "fintech-grade design",
    "San Francisco agency",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
