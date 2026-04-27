import type { Metadata } from "next";
import Link from "next/link";
import { LegalSection } from "@/components/legal/LegalSection";
import { PageShell } from "@/components/PageShell";

const LAST_UPDATED = "25 April 2026";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing use of the Maa Jaanki website and related online services.",
};

export default function TermsOfServicePage() {
  return (
    <PageShell
      title="Terms of Service"
      subtitle="Please read these terms carefully before using our website or online booking links."
    >
      <p className="font-sans text-xs uppercase tracking-[0.15em] text-menu-copper">
        Last updated {LAST_UPDATED}
      </p>

      <div className="mt-10 space-y-0">
        <LegalSection title="Agreement">
          <p>
            These Terms of Service (“Terms”) govern your access to and use of
            the Maa Jaanki website and related online features (collectively, the
            “Services”). By using the Services, you agree to these Terms. If you
            do not agree, do not use the Services.
          </p>
        </LegalSection>

        <LegalSection title="Use of the website">
          <p>You agree to use the Services only for lawful purposes and in a way that does not:</p>
          <ul>
            <li>Violate any applicable law or regulation;</li>
            <li>Infringe the rights of others, including intellectual property or privacy rights;</li>
            <li>Introduce malware, attempt unauthorized access, or disrupt servers or networks;</li>
            <li>Scrape, harvest, or automate access to our content except as allowed by robots.txt or with our prior written consent.</li>
          </ul>
        </LegalSection>

        <LegalSection title="Reservations and communications">
          <p>
            Features that connect you to WhatsApp, phone, or other channels are
            provided for your convenience. Submitting a request does not
            guarantee availability, seating, or pricing. Final confirmation of
            reservations and any conditions (including timing, party size, and
            house policies) is subject to agreement with the restaurant staff.
          </p>
        </LegalSection>

        <LegalSection title="Intellectual property">
          <p>
            Text, images, logos, design, and other materials on this website are
            owned by Maa Jaanki or its licensors and are protected by copyright
            and other laws. You may not copy, modify, distribute, or create
            derivative works from our materials without prior written permission,
            except for temporary copies in your browser cache for personal,
            non-commercial viewing.
          </p>
        </LegalSection>

        <LegalSection title="Disclaimer">
          <p>
            The Services and all content are provided “as is” and “as
            available”. To the fullest extent permitted by law, we disclaim
            warranties of any kind, whether express or implied, including
            implied warranties of merchantability, fitness for a particular
            purpose, and non-infringement. We do not warrant that the Services
            will be uninterrupted, error-free, or free of harmful components.
          </p>
        </LegalSection>

        <LegalSection title="Limitation of liability">
          <p>
            To the fullest extent permitted by applicable law, Maa Jaanki and its
            owners, staff, and affiliates will not be liable for any indirect,
            incidental, special, consequential, or punitive damages, or any loss
            of profits, data, or goodwill, arising from your use of the Services
            or inability to use them. Our total liability for any claim arising
            out of these Terms or the Services is limited to the greater of (a)
            the amount you paid us specifically for use of the Services in the
            twelve months before the claim, or (b) INR 1,000, except where
            liability cannot be limited by law.
          </p>
        </LegalSection>

        <LegalSection title="Third-party links">
          <p>
            The Services may link to third-party websites or applications (such
            as maps or social platforms). We are not responsible for their
            content, terms, or practices. Your use of third-party services is at
            your own risk.
          </p>
        </LegalSection>

        <LegalSection title="Indemnity">
          <p>
            You agree to indemnify and hold harmless Maa Jaanki and its
            personnel from claims, damages, losses, or expenses (including
            reasonable legal fees) arising from your misuse of the Services or
            violation of these Terms, to the extent permitted by law.
          </p>
        </LegalSection>

        <LegalSection title="Governing law">
          <p>
            These Terms are governed by the laws of India. Courts located in
            Uttar Pradesh, India, shall have exclusive jurisdiction over disputes
            arising from these Terms or the Services, subject to any mandatory
            provisions of law that cannot be waived.
          </p>
        </LegalSection>

        <LegalSection title="Changes">
          <p>
            We may modify these Terms at any time. We will update the “Last
            updated” date when we do. Your continued use of the Services after
            changes become effective constitutes acceptance of the revised
            Terms.
          </p>
        </LegalSection>

        <LegalSection title="Contact">
          <p>
            For questions about these Terms, please reach us via the{" "}
            <Link href="/contact">contact page</Link> or the contact information
            published on this website.
          </p>
        </LegalSection>

        <p className="mt-12 border-t border-black/[0.06] pt-8 font-sans text-xs leading-relaxed text-brand-nav/80">
          This document is provided for general information and does not
          constitute legal advice. For specific legal questions, consult a
          qualified professional.
        </p>
      </div>
    </PageShell>
  );
}
