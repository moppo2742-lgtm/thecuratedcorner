"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EASE } from "@/lib/animations";

export function Cta() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-[2.5rem] border border-border bg-foreground px-6 py-16 text-center text-background shadow-lift sm:px-16 sm:py-20"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-accent/40 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000,transparent)]" />
          </div>

          <span className="relative inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Join 250,000 considered shoppers
          </span>
          <h2 className="relative mx-auto mt-6 max-w-2xl font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Your weekly edit of the very best finds
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base text-background/70 sm:text-lg">
            One beautiful email. Zero clutter. Only the pieces worth your attention — delivered
            every week, free.
          </p>
          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="#contact" size="lg" variant="secondary" className="bg-background text-foreground">
              Join the weekly edit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              href="#pricing"
              size="lg"
              variant="outline"
              className="border-white/25 text-background hover:bg-white/10"
            >
              Compare memberships
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
