"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, ShoppingBag, Palette } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { features } from "@/lib/site";
import { fadeUp, EASE } from "@/lib/animations";

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-muted/25 py-24 lg:py-32">
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Copy + checklist */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Why readers trust us
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
                Taste you can trust,{" "}
                <span className="text-gradient">reviews you can too</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
                No sponsored fluff, no algorithm-chasing. Just a small team of editors doing the
                legwork so every recommendation is one we&apos;d make to a close friend.
              </p>
            </Reveal>

            <RevealGroup as="ul" className="mt-8 space-y-4">
              {features.map((f) => (
                <motion.li key={f.title} variants={fadeUp} className="flex gap-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-semibold">{f.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {f.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </RevealGroup>

            <Reveal delay={0.15}>
              <div className="mt-9">
                <Button href="#pricing" size="lg">
                  See membership plans
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Illustration / visual */}
          <Reveal delay={0.1}>
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/20 via-accent/10 to-gold/20 blur-2xl"
              />
              <div className="glass-strong rounded-[2rem] p-4 shadow-lift">
                <div className="rounded-3xl bg-gradient-to-br from-background to-muted/50 p-6">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-lg font-semibold">Editor&apos;s Verdict</p>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      Tested
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      { icon: ShoppingBag, label: "Quality of materials", value: 96 },
                      { icon: Palette, label: "Versatility", value: 88 },
                      { icon: Sparkles, label: "Value for money", value: 92 },
                    ].map((row, i) => (
                      <div key={row.label} className="rounded-2xl border border-border bg-card p-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="inline-flex items-center gap-2 font-medium">
                            <row.icon className="h-4 w-4 text-primary" />
                            {row.label}
                          </span>
                          <span className="text-muted-foreground">{row.value}%</span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${row.value}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: EASE }}
                            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3 rounded-2xl bg-primary/5 p-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-5 w-5" />
                    </span>
                    <p className="text-sm">
                      <span className="font-semibold">Editors&apos; pick.</span>{" "}
                      <span className="text-muted-foreground">
                        Added to the permanent collection.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
