import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "AgencyFour's commitment to an accessible website.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility" updated="December 4, 2026">
      <p>
        AgencyFour is committed to making our website usable by everyone. We aim to conform to WCAG
        2.2 Level AA: semantic HTML, keyboard access, visible focus, sufficient contrast, text
        alternatives, and respect for reduced-motion preferences.
      </p>
      <h2>Things we do</h2>
      <ul>
        <li>Semantic structure, landmarks, and a skip-to-content link.</li>
        <li>Full keyboard operability with visible focus rings.</li>
        <li>Alt text, labels, ARIA where appropriate, and clear error messages.</li>
        <li>Fluid, responsive layouts that work at 200% zoom.</li>
      </ul>
      <h2>Feedback</h2>
      <p>
        If you encounter a barrier, please let us know through our <a href="/contact">contact page</a>.
        We review accessibility feedback promptly and work to resolve issues.
      </p>
    </LegalPage>
  );
}
