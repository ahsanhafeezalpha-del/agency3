"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Dribbble, Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Footer — navy background, organized link columns, social icons,     */
/* newsletter signup.                                                  */
/* ------------------------------------------------------------------ */

const socials = [
  { label: "Twitter", href: siteConfig.socials.twitter, icon: Twitter },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: Linkedin },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: Instagram },
  { label: "Dribbble", href: siteConfig.socials.dribbble, icon: Dribbble },
  { label: "GitHub", href: siteConfig.socials.github, icon: Github },
];

export function Footer() {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Please enter a valid email address.");
      setSubscribed(false);
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="footer-navy relative overflow-hidden" aria-label="Footer">
      {/* top accent hairline */}
      <div className="bg-brand-gradient h-1 w-full" aria-hidden="true" />

      <div className="container-page py-section">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand + newsletter */}
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} — home`}>
              <span className="bg-brand-gradient flex h-8 w-8 items-center justify-center rounded-lg" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                  <path d="M5 18 L12 5 L19 18" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8.5 14.5 H15.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-text-primary">
                Agency<span className="text-brand">Four</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">{siteConfig.tagline}.</p>

            <form onSubmit={onSubscribe} noValidate className="mt-6" aria-label="Newsletter signup">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "newsletter-error" : undefined}
                  className="h-11 w-full rounded-pill border border-border bg-surface px-4 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-brand focus:outline-none focus:shadow-focus"
                />
                <Button type="submit" size="sm" className="shrink-0" aria-label="Subscribe to newsletter">
                  Subscribe
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
              {error && (
                <p id="newsletter-error" role="alert" className="mt-2 text-xs text-danger">
                  {error}
                </p>
              )}
              {subscribed && !error && (
                <p role="status" className="mt-2 text-xs text-success">
                  You're in. Watch your inbox for the first edition.
                </p>
              )}
            </form>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {siteConfig.footerColumns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-sm font-semibold text-text-primary">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-text-secondary transition-colors hover:text-brand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <ul className="flex items-center gap-1" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-surface hover:text-brand focus-visible:outline-none focus-visible:shadow-focus"
                >
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <p className="text-xs text-text-muted">
            {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.region}
          </p>
        </div>
      </div>
    </footer>
  );
}
