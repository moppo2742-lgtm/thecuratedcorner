"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, ShoppingBag, Heart, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { heroStats, brands } from "@/lib/site";
import { EASE } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-44">
      {/* Decorative animated background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-primary/25 via-accent/15 to-transparent blur-3xl animate-float-slow" />
        <div className="absolute -right-24 top-40 h-96 w-96 rounded-full bg-gold/20 blur-3xl animate-float" />
        <div className="absolute -left-24 top-72 h-80 w-80 rounded-full bg-accent/15 blur-3xl animate-float-slow" />
        <div className="grid-mask absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.04)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.04)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-1.5 text-xs font-medium backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-muted-foreground">The Summer Edit is live — 48 new finds</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Handpicked finds for a{" "}
            <span className="text-gradient bg-size-200 animate-gradient-pan">
              beautifully curated
            </span>{" "}
            life
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            Fashion, beauty, and lifestyle edits — tested by real editors, refreshed every week.
            Skip the endless scroll and shop only what&apos;s truly worth it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button href="#portfolio" size="lg">
              Explore the edits
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href="#about" size="lg" variant="outline">
              <Play className="h-4 w-4" />
              Our story
            </Button>
          </motion.div>
        </div>

        {/* Floating dashboard-style cards */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="glass-strong relative overflow-hidden rounded-3xl p-3 shadow-lift"
          >
            <div className="rounded-2xl bg-gradient-to-br from-muted/60 to-background p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This week&apos;s edit</p>
                  <p className="font-display text-xl font-semibold">Effortless Summer</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  <TrendingUp className="h-3.5 w-3.5" /> Trending
                </span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: ShoppingBag, label: "Linen Set", tag: "Fashion" },
                  { icon: Heart, label: "Glow Serum", tag: "Beauty" },
                  { icon: Sparkles, label: "Ceramic Vase", tag: "Home" },
                  { icon: Star, label: "Silk Scrunchie", tag: "Accessory" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.08, ease: EASE }}
                    className="rounded-2xl border border-border bg-card p-4"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <p className="mt-3 text-sm font-semibold">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.tag}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
            className="glass-strong absolute -left-4 top-16 hidden rounded-2xl px-4 py-3 shadow-lift sm:-left-8 md:block"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gold/20 text-gold">
                <Star className="h-4 w-4 fill-current" />
              </span>
              <div>
                <p className="text-sm font-semibold">4.9 / 5</p>
                <p className="text-xs text-muted-foreground">12k reader reviews</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.85, ease: EASE }}
            className="glass-strong absolute -right-4 bottom-10 hidden rounded-2xl px-4 py-3 shadow-lift sm:-right-8 md:block"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 text-primary">
                <Heart className="h-4 w-4 fill-current" />
              </span>
              <div>
                <p className="text-sm font-semibold">+2,480</p>
                <p className="text-xs text-muted-foreground">saved this week</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1, ease: EASE }}
              className="text-center"
            >
              <Counter
                value={stat.value}
                className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
              />
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Client logos */}
        <div className="mx-auto mt-16 max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            As featured in
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 opacity-70">
            {brands.slice(0, 6).map((brand) => (
              <span key={brand} className="font-display text-lg font-semibold tracking-tight">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
