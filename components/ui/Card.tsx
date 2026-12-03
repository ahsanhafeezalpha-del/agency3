import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Card — soft border, subtle shadow; hover elevates + border→brand.   */
/* ------------------------------------------------------------------ */

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Disable hover interaction (e.g. static content cards). */
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, interactive = true, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border border-border bg-elevated shadow-card",
        "transition-[transform,box-shadow,border-color] duration-300 ease-out-quart",
        interactive &&
          "hover:-translate-y-1 hover:border-brand/50 hover:shadow-elevated motion-reduce:hover:translate-y-0",
        className
      )}
      {...props}
    />
  );
});
