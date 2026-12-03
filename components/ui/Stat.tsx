import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Stat — big navy number with blue accent suffix (e.g. `500+`),       */
/* tabular numerals.                                                   */
/* ------------------------------------------------------------------ */

export interface StatProps {
  value: string;
  accent?: string;
  label: string;
  className?: string;
}

export function Stat({ value, accent, label, className }: StatProps) {
  return (
    <div className={cn("text-center", className)}>
      <p className="nums-tabular font-display text-[clamp(2rem,1.4rem+1.8vw,3rem)] font-bold leading-none text-text-primary">
        {value}
        {accent && <span className="text-brand">{accent}</span>}
      </p>
      <p className="mt-2 text-sm font-medium text-text-secondary">{label}</p>
    </div>
  );
}
