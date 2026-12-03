"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Navbar — sticky, glassy; shrinks on scroll; logo left, links        */
/* center, CTA right; mobile hamburger with focus management.          */
/* ------------------------------------------------------------------ */

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const toggleRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change.
  React.useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll + Escape-to-close while menu is open.
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[height,background-color,border-color,box-shadow] duration-300 ease-out-quart",
        "glass",
        scrolled ? "h-14 border-border shadow-card" : "h-16 border-transparent"
      )}
    >
      <nav aria-label="Main navigation" className="container-page flex h-full items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:shadow-focus"
          aria-label={`${siteConfig.name} — home`}
        >
          <span className="bg-brand-gradient flex h-8 w-8 items-center justify-center rounded-lg shadow-card" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <path d="M5 18 L12 5 L19 18" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8.5 14.5 H15.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-text-primary">
            Agency<span className="text-brand">Four</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200",
                  isActive(item.href)
                    ? "text-brand"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button href="/contact" size="sm">
            Start a Project
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-text-primary transition-colors hover:bg-surface lg:hidden focus-visible:outline-none focus-visible:shadow-focus"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background lg:hidden"
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "block rounded-md px-3 py-3 text-base font-medium transition-colors",
                  isActive(item.href) ? "bg-brand-soft text-brand-dark" : "text-text-primary hover:bg-surface"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Button href="/contact" className="w-full">
              Start a Project
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
