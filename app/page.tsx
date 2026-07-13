import { Contact, About, BlogPreview, FAQ, Features, Portfolio, Pricing, Process, Services, Testimonials, TrustedBy } from "@/components/sections";
import { FloatingControls } from "@/components/floating-controls";
import { Hero } from "@/components/hero";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://thecuratedcorner.com/#organization",
      name: "The Curated Corner",
      url: "https://thecuratedcorner.com",
      description:
        "A discerning edit of fashion, beauty, home, wellness, and considered living."
    },
    {
      "@type": "WebSite",
      "@id": "https://thecuratedcorner.com/#website",
      url: "https://thecuratedcorner.com",
      name: "The Curated Corner",
      publisher: {
        "@id": "https://thecuratedcorner.com/#organization"
      }
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navigation />
      <main>
        <Hero />
        <TrustedBy />
        <About />
        <Services />
        <Features />
        <Portfolio />
        <Process />
        <Testimonials />
        <Pricing />
        <FAQ />
        <BlogPreview />
        <Contact />
      </main>
      <SiteFooter />
      <FloatingControls />
    </>
  );
}
