import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the diggittale website and services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="December 4, 2026">
      <p>
        By accessing or using the diggittale website and services, you agree to these Terms of
        Service. If you do not agree, please do not use the site.
      </p>
      <h2>Use of the site</h2>
      <p>
        You agree to use the site lawfully and not to interfere with its security, integrity, or
        availability. You may not scrape, reverse engineer, or misuse content without permission.
      </p>
      <h2>Services &amp; contracts</h2>
      <p>
        Any agency engagement is governed by a separate written agreement (scope, timeline, fees,
        IP, confidentiality). These website terms do not replace a project contract.
      </p>
      <h2>Intellectual property</h2>
      <p>
        Site content, branding, and code are owned by diggittale or its licensors. Nothing on this
        site grants you a license except as expressly stated. Where a project contract provides
        otherwise, that contract governs deliverables.
      </p>
      <h2>No warranty</h2>
      <p>
        The site and content are provided "as is" without warranties of any kind. We do not
        guarantee that the site will be uninterrupted, error-free, or that content is complete.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, diggittale is not liable for indirect, incidental,
        or consequential damages arising from use of the site.
      </p>
      <h2>Changes</h2>
      <p>We may update these terms. Continued use after changes constitutes acceptance.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms: see our <a href="/contact">contact page</a>.
      </p>
    </LegalPage>
  );
}
