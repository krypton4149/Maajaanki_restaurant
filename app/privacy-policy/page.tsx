import type { Metadata } from "next";
import Link from "next/link";
import { LegalSection } from "@/components/legal/LegalSection";
import { PageShell } from "@/components/PageShell";

const LAST_UPDATED = "25 April 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Maa Jaanki collects, uses, and protects information when you use our website or contact us.",
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      title="Privacy Policy"
      subtitle="How we handle your information when you visit our website or reach out about dining and reservations."
    >
      <p className="font-sans text-xs uppercase tracking-[0.15em] text-menu-copper">
        Last updated {LAST_UPDATED}
      </p>

      <div className="mt-10 space-y-0">
        <LegalSection title="Introduction">
          <p>
            This Privacy Policy describes how Maa Jaanki (“we”, “us”, “our”)
            treats information in connection with this website. By using the
            site, you agree to this policy. If you do not agree, please
            discontinue use of the website.
          </p>
        </LegalSection>

        <LegalSection title="Information we may collect">
          <p>Depending on how you interact with us, we may process:</p>
          <ul>
            <li>
              <strong>Website usage data</strong> such as pages viewed,
              approximate location derived from IP address, browser type, device
              type, and timestamps — typically available through standard server
              or hosting logs.
            </li>
            <li>
              <strong>Information you choose to send us</strong> when you use
              contact or reservation features. Where those features open
              WhatsApp or email, the content you send is transmitted through
              those services under their own terms and privacy policies.
            </li>
          </ul>
        </LegalSection>

        <LegalSection title="How we use information">
          <p>We use information to:</p>
          <ul>
            <li>Operate, maintain, and improve this website;</li>
            <li>Respond to inquiries and reservation-related messages;</li>
            <li>Protect the security and integrity of our services; and</li>
            <li>Comply with applicable law.</li>
          </ul>
        </LegalSection>

        <LegalSection title="WhatsApp and other third parties">
          <p>
            Some buttons or forms may link to{" "}
            <a
              href="https://www.whatsapp.com/legal"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>{" "}
            (Meta) so you can message us directly. We do not control WhatsApp’s
            processing of your account data or message content. Please review
            their policies before use.
          </p>
          <p>
            Our website may contain links to other sites (for example, maps or
            social media). We are not responsible for the privacy practices of
            those sites.
          </p>
        </LegalSection>

        <LegalSection title="Cookies">
          <p>
            We aim to keep cookie use minimal. Essential cookies may be used for
            basic site functionality or security. If we introduce optional
            analytics or marketing cookies in the future, we will update this
            policy and, where required, seek your consent.
          </p>
        </LegalSection>

        <LegalSection title="Retention">
          <p>
            We retain information only as long as needed for the purposes above,
            including any period required by law or for legitimate business
            records (for example, reservation correspondence you send us).
          </p>
        </LegalSection>

        <LegalSection title="Your rights">
          <p>
            Depending on applicable law (including data protection rules in
            India where they apply), you may have the right to access,
            correct, or delete certain personal information, or to object to or
            restrict certain processing. To make a request, contact us using
            the details on our{" "}
            <Link href="/contact">contact page</Link>.
          </p>
        </LegalSection>

        <LegalSection title="Children’s privacy">
          <p>
            This website is not directed at children under 16. We do not
            knowingly collect personal information from children. If you believe
            we have received such information, please contact us and we will take
            appropriate steps to delete it.
          </p>
        </LegalSection>

        <LegalSection title="Security">
          <p>
            We use reasonable measures to protect information, but no method of
            transmission over the Internet is completely secure. Please use
            discretion when sharing sensitive personal details.
          </p>
        </LegalSection>

        <LegalSection title="Changes to this policy">
          <p>
            We may update this Privacy Policy from time to time. The “Last
            updated” date at the top will change when we do. Continued use of the
            website after changes constitutes acceptance of the updated policy.
          </p>
        </LegalSection>

        <LegalSection title="Contact">
          <p>
            Questions about this Privacy Policy may be directed through the
            channels listed on our <Link href="/contact">contact page</Link> or
            at the restaurant during service hours.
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
