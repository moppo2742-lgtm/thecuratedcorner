"use client";

import { motion } from "framer-motion";
import { Target, Eye, Leaf } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/animations";
import { timeline } from "@/lib/site";

const pillars = [
  {
    icon: Target,
    title: "Our mission",
    body: "To make thoughtful shopping effortless — replacing the overwhelm of endless choice with a small, trusted edit you'll actually love.",
  },
  {
    icon: Eye,
    title: "Our vision",
    body: "A world where every purchase feels considered: better things, bought less often, chosen with confidence and care.",
  },
  {
    icon: Leaf,
    title: "Our promise",
    body: "Honest, independent reviews. We test before we tell, and we only recommend what earns a permanent place in our own lives.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Our story"
          title={
            <>
              Curated with intention,{" "}
              <span className="text-gradient">reviewed with honesty</span>
            </>
          }
          description="The Curated Corner began as a weekly note to friends. Today it's a trusted editorial studio helping a quarter of a million people shop with intention."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="group h-full rounded-3xl border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Timeline */}
        <div className="mt-20">
          <Reveal>
            <h3 className="text-center font-display text-2xl font-semibold sm:text-3xl">
              The journey so far
            </h3>
          </Reveal>
          <RevealGroup className="relative mt-12 grid gap-8 md:grid-cols-4">
            <div
              aria-hidden
              className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block"
            />
            {timeline.map((item) => (
              <motion.div key={item.year} variants={fadeUp} className="relative">
                <div className="flex items-center gap-3 md:flex-col md:items-start">
                  <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-border bg-background font-display text-sm font-semibold text-primary shadow-soft">
                    {item.year.slice(2)}
                  </span>
                </div>
                <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {item.year}
                </p>
                <h4 className="mt-1 font-semibold">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
