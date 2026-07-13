import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "How affiliate relationships support The Curated Corner while preserving editorial independence."
};

export default function AffiliateDisclosure() {
  return (
    <LegalPage
      eyebrow="Editorial transparency"
      title="Affiliate disclosure"
      updated="July 13, 2026"
    >
      <section>
        <h2>How the corner is supported</h2>
        <p>
          Some links on The Curated Corner may be affiliate links. If you make a
          purchase through one of these links, we may receive a commission at no
          additional cost to you.
        </p>
      </section>
      <section>
        <h2>Editorial independence</h2>
        <p>
          Compensation never guarantees inclusion, a favourable review, or continued
          coverage. Products are selected according to the same standards of design,
          usefulness, longevity, and value whether or not an affiliate relationship
          exists.
        </p>
      </section>
      <section>
        <h2>Sponsored work</h2>
        <p>
          Paid partnerships and sponsored editorial projects are clearly identified.
          We accept them selectively and only when we believe the subject is relevant
          and genuinely useful to our audience.
        </p>
      </section>
      <section>
        <h2>Your purchase decisions</h2>
        <p>
          Prices, availability, ingredients, and product specifications can change.
          Please review the retailer’s current information and make purchasing
          decisions based on your own needs and circumstances.
        </p>
      </section>
      <section>
        <h2>Questions</h2>
        <p>
          For questions about a relationship or recommendation, contact{" "}
          <a href="mailto:hello@thecuratedcorner.com">
            hello@thecuratedcorner.com
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
