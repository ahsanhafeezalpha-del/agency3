import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* SectionHeading — eyebrow (uppercase, blue, tracking-widest) +       */
/* large navy headline + gray subtext.                                 */
/* ------------------------------------------------------------------ */

export interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn(centered && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand">
          {eyebrow}
        </p>
      )}
      <Heading className="text-h2 font-display font-bold text-text-primary">{title}</Heading>
      {subtitle && (
        <p className={cn("mt-4 text-lg leading-relaxed text-text-secondary", centered && "mx-auto max-w-2xl")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
