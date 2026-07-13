import { Marquee } from "@/components/ui/marquee";
import { brands } from "@/lib/site";

export function TrustedBy() {
  return (
    <section aria-label="Trusted by leading brands" className="border-y border-border bg-muted/20 py-10">
      <div className="container">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
          Trusted by tastemakers &amp; loved by 250,000 readers
        </p>
      </div>
      <Marquee duration={30}>
        {brands.map((brand) => (
          <span
            key={brand}
            className="font-display text-2xl font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground"
          >
            {brand}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
