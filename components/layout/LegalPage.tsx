import type { ReactNode } from "react";

/* Shared shell for simple legal/static pages. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="py-section">
      <div className="container-page max-w-3xl">
        <h1 className="text-h1 font-display font-bold">{title}</h1>
        {updated && <p className="mt-2 text-sm text-text-muted">Last updated: {updated}</p>}
        <div className="mt-10 space-y-4 text-base leading-relaxed text-text-secondary [&_a]:font-medium [&_a]:text-brand [&_a]:hover:text-brand-dark [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-h4 [&_h2]:font-semibold [&_h2]:text-text-primary [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </div>
      </div>
    </div>
  );
}
