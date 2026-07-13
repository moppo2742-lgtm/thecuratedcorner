"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { plans } from "@/lib/site";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/animations";

export function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-muted/25 py-24 lg:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Membership"
          title={
            <>
              Choose your level of <span className="text-gradient">curation</span>
            </>
          }
          description="Start free, upgrade whenever you like. Every plan is month-to-month with no lock-in."
        />

        <RevealGroup className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              className={cn(
                "relative flex flex-col rounded-3xl border p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5",
                plan.highlighted
                  ? "border-primary/40 bg-card shadow-lift lg:-my-4 lg:py-12"
                  : "border-border bg-card hover:shadow-lift"
              )}
            >
              {plan.highlighted && (
                <>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-primary/10 to-transparent"
                  />
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-soft">
                    <Sparkles className="h-3.5 w-3.5" /> Most popular
                  </span>
                </>
              )}

              <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-5xl font-semibold tracking-tight">
                  {plan.price}
                </span>
                <span className="pb-1.5 text-sm text-muted-foreground">{plan.cadence}</span>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span
                      className={cn(
                        "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                        plan.highlighted
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary"
                      )}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <Button
                  href="#contact"
                  variant={plan.highlighted ? "primary" : "outline"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </RevealGroup>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Prices in USD · Cancel anytime · 14-day happiness guarantee
        </p>
      </div>
    </section>
  );
}
