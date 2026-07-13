"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { posts } from "@/lib/site";
import { fadeUp } from "@/lib/animations";

const covers = [
  "from-rose-400/40 to-orange-300/30",
  "from-fuchsia-400/40 to-pink-300/30",
  "from-amber-400/40 to-yellow-300/30",
];

export function BlogPreview() {
  return (
    <section id="blog" className="relative py-24 lg:py-32">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="The Journal"
            title={
              <>
                Stories, edits &amp; <span className="text-gradient">shopping notes</span>
              </>
            }
            description="Long-reads, styling guides, and behind-the-scenes from the studio."
            className="max-w-xl"
          />
          <Button href="#" variant="outline" className="shrink-0">
            View all articles
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <motion.article
              key={post.title}
              variants={fadeUp}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${covers[posts.indexOf(post) % covers.length]} transition-transform duration-500 group-hover:scale-105`}
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/25 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{post.date}</span>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
