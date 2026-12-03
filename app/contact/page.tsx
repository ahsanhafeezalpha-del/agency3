import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with AgencyFour. Tell us about your goals — we reply within one business day with a clear plan, honest timeline and no obligation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="py-section">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          {/* Left: intro + details */}
          <Reveal>
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Let's make something <span className="text-gradient">worth measuring.</span>
                </>
              }
              subtitle="Ready to start, or just exploring? Send us a note. We read everything and reply within one business day."
              className="max-w-md"
            />

            <ul className="mt-10 space-y-5">
              <li className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-text-primary">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm text-text-secondary hover:text-brand">
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-text-primary">Phone</p>
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-sm text-text-secondary hover:text-brand">
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-text-primary">Studio</p>
                  <p className="text-sm text-text-secondary">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.region} {siteConfig.address.postalCode}
                  </p>
                </div>
              </li>
            </ul>

            <p className="mt-8 text-sm text-text-muted">
              Typical response time: under 24 hours on business days. Enterprise inquiries route to a senior partner.
            </p>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <div className="rounded-xl border border-border bg-elevated p-6 shadow-card sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
