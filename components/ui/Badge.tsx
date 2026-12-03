import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Badge / Pill — light blue background, blue text.                    */
/* e.g. "⚡ Trusted by 200+ brands"                                     */
/* ------------------------------------------------------------------ */

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "brand" | "surface" | "success" | "neutral";
}

export function Badge({ className, tone = "brand", children, ...props }: BadgeProps) {
  const tones = {
    brand: "bg-brand-soft text-brand-dark border border-brand-soft",
    surface: "bg-surface text-text-secondary border border-border",
    success: "bg-success-soft text-success border border-success-soft",
    neutral: "bg-background text-text-secondary border border-border",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-semibold tracking-wide",
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
