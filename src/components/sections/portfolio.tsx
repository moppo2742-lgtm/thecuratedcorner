"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { projects, projectCategories } from "@/lib/site";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/animations";

const gradients: Record<string, string> = {
  Fashion: "from-rose-400/40 to-orange-300/30",
  Beauty: "from-fuchsia-400/40 to-pink-300/30",
  Home: "from-amber-400/40 to-yellow-300/30",
  Wellness: "from-emerald-400/40 to-teal-300/30",
};

const spanClasses: Record<string, string> = {
  tall: "sm:row-span-2",
  wide: "sm:col-span-2",
  regular: "",
};

export function Portfolio() {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="relative py-24 lg:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Collections"
          title={
            <>
              Curated edits &amp; <span className="text-gradient">case studies</span>
            </>
          }
          description="Browse our latest seasonal collections — each a complete edit with styling notes and honest verdicts."
        />

        <Reveal>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
                className={cn(
                  "relative rounded-full px-5 py-2 text-sm font-medium transition-colors",
                  active === cat
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active === cat && (
                  <motion.span
                    layoutId="portfolio-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div
          layout
          className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: EASE }}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border border-border shadow-soft",
                  spanClasses[project.span]
                )}
              >
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-105",
                    gradients[project.category]
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 max-w-xs text-sm text-white/80 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {project.blurb}
                  </p>
                </div>
                <span className="absolute right-5 top-5 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
