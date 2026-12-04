import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How AgencyFour uses cookies and similar technologies.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" updated="December 4, 2026">
      <p>
        This policy explains how AgencyFour uses cookies and similar technologies on our website.
      </p>
      <h2>What are cookies?</h2>
      <p>
        Cookies are small text files stored on your device to remember preferences, keep the site
        secure, and understand how it is used.
      </p>
      <h2>Categories</h2>
      <ul>
        <li><strong>Strictly necessary:</strong> required for security and core functionality.</li>
        <li><strong>Preferences:</strong> remember choices such as theme.</li>
        <li><strong>Analytics:</strong> help us understand usage; used only with your consent.</li>
      </ul>
      <h2>Managing cookies</h2>
      <p>
        You can manage or disable cookies in your browser settings. Disabling strictly necessary
        cookies may affect site functionality. Withdrawing consent does not affect processing
        already performed.
      </p>
      <h2>Contact</h2>
      <p>Questions: see our <a href="/contact">contact page</a>.</p>
    </LegalPage>
  );
}
