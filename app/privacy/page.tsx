import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AgencyFour collects, uses, stores and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 4, 2026">
      <p>
        AgencyFour ("we", "us", "our") respects your privacy. This policy explains what personal
        information we collect, why we collect it, how we use it, and the choices you have.
      </p>
      <h2>Information we collect</h2>
      <p>
        We collect information you provide directly, such as your name, email address, company, and
        project details when you contact us or subscribe to our newsletter. We automatically collect
        limited technical data such as IP address, browser type, device, and pages visited to operate,
        secure, and improve the site. We do not sell your personal information.
      </p>
      <h2>How we use information</h2>
      <p>
        We use your information to respond to inquiries, deliver services, send requested updates,
        improve our website, and comply with legal obligations. We rely on legitimate interests and
        consent as appropriate under applicable law.
      </p>
      <h2>Cookies</h2>
      <p>
        We use strictly necessary cookies and, with your consent, analytics cookies. See our{" "}
        <a href="/cookies">Cookie Policy</a> for details.
      </p>
      <h2>Sharing</h2>
      <p>
        We share information only with trusted service providers who process data on our behalf, or
        where required by law. Third parties are contractually obligated to protect your data.
      </p>
      <h2>Retention &amp; security</h2>
      <p>
        We retain personal information only as long as necessary for the purposes described here or
        as required by law. We use appropriate technical and organizational measures to protect your data.
      </p>
      <h2>Your rights</h2>
      <p>
        Depending on your jurisdiction, you may have rights to access, correct, delete, port, or
        restrict processing of your data, and to object or withdraw consent. Contact us to exercise
        these rights; we will respond as required by applicable law.
      </p>
      <h2>Contact</h2>
      <p>
        Privacy questions: see our <a href="/contact">contact page</a>.
      </p>
    </LegalPage>
  );
}
