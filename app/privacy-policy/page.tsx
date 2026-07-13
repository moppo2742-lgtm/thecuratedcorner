import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Curated Corner collects, uses, and protects information."
};

export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Your privacy"
      title="Privacy policy"
      updated="July 13, 2026"
    >
      <section>
        <h2>Our approach</h2>
        <p>
          The Curated Corner respects your privacy and collects only the information
          needed to provide our editorial services, respond to enquiries, and improve
          the reader experience.
        </p>
      </section>
      <section>
        <h2>Information you share</h2>
        <p>
          We may receive your name, email address, and any details you choose to
          include when you subscribe, contact us, or request a personalised service.
          Please do not submit sensitive personal information through our forms.
        </p>
      </section>
      <section>
        <h2>Analytics and cookies</h2>
        <p>
          Essential cookies support core website preferences. Optional,
          privacy-conscious analytics may be used only after consent to understand
          aggregate usage and improve our content. You can change your browser cookie
          settings at any time.
        </p>
      </section>
      <section>
        <h2>How information is used</h2>
        <p>
          Information may be used to deliver requested communications, respond to
          messages, administer membership, prevent misuse, and understand which
          editorial topics are most useful. We do not sell personal information.
        </p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          You may unsubscribe using the link in any editorial email. To request
          access, correction, or deletion of information associated with you, email{" "}
          <a href="mailto:privacy@thecuratedcorner.com">
            privacy@thecuratedcorner.com
          </a>
          .
        </p>
      </section>
      <section>
        <h2>Updates</h2>
        <p>
          We may revise this notice as our services evolve. Material changes will be
          reflected by the date above and communicated where appropriate.
        </p>
      </section>
    </LegalPage>
  );
}
