"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup } from "@/components/ui/reveal";
import { processSteps } from "@/lib/site";
import { fadeUp, EASE } from "@/lib/animations";

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-muted/25 py-24 lg:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From thousands of options to{" "}
              <span className="text-gradient">the few worth loving</span>
            </>
          }
          description="A rigorous four-step process behind every edit we publish."
        />

        <RevealGroup className="relative mt-16 grid gap-8 md:grid-cols-4">
          {/* Animated connector */}
          <div aria-hidden className="absolute left-0 right-0 top-8 hidden md:block">
            <div className="mx-auto h-px w-[75%] bg-border" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE }}
              className="mx-auto -mt-px h-px w-[75%] origin-left bg-gradient-to-r from-primary via-accent to-gold"
            />
          </div>

          {processSteps.map((step, i) => (
            <motion.div key={step.title} variants={fadeUp} className="relative text-center md:text-left">
              <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-background shadow-soft md:mx-0">
                <step.icon className="h-7 w-7 text-primary" />
                <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
