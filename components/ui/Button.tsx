"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Button — primary (brand gradient), secondary (outlined), ghost.     */
/* Sizes sm / md / lg. Loading state. Hover scale(1.02) micro-interact.*/
/* ------------------------------------------------------------------ */

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium " +
  "transition-[transform,box-shadow,background-color,border-color,color,opacity] duration-200 ease-out-quart " +
  "will-change-transform active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 " +
  "focus-visible:outline-none focus-visible:shadow-focus";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-gradient text-white shadow-card hover:-translate-y-0.5 hover:shadow-button-hover hover:scale-[1.02]",
  secondary:
    "border border-border-strong bg-background text-text-primary shadow-card hover:border-brand hover:text-brand hover:-translate-y-0.5 hover:shadow-elevated hover:scale-[1.02]",
  ghost:
    "text-text-secondary hover:text-text-primary hover:bg-surface hover:scale-[1.02]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-base",
  lg: "h-12 px-8 text-base md:text-lg",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Render as a Next.js Link when provided. */
  href?: string;
  /** Target for rendered link. */
  target?: string;
  rel?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", loading = false, href, children, disabled, ...props },
  ref
) {
  const classes = cn(base, variants[variant], sizes[size], className);

  const content = (
    <>
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </>
  );

  if (href) {
    const { type: _type, ...anchorProps } = props as ButtonProps & { type?: string };
    return (
      <Link
        href={href}
        className={classes}
        aria-disabled={disabled || loading || undefined}
        {...(anchorProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  );
});
