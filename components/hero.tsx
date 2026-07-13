"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Bookmark,
  Check,
  Clock3,
  Sparkles
} from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

function ProductCard() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -left-4 top-[22%] z-20 hidden w-[190px] rounded-[22px] border border-white/60 bg-white/75 p-3 shadow-soft backdrop-blur-xl sm:block lg:-left-20"
    >
      <div className="relative aspect-[1.25] overflow-hidden rounded-2xl">
        <Image
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=85"
          alt="Neutral capsule wardrobe inspiration"
          fill
          sizes="190px"
          className="object-cover"
        />
      </div>
      <div className="flex items-center justify-between pt-3 text-ink">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-ink/45">
            Weekly find
          </p>
          <p className="mt-1 text-xs font-semibold">The perfect layer</p>
        </div>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white">
          <Bookmark size={13} />
        </span>
      </div>
    </motion.div>
  );
}

function ReviewCard() {
  return (
    <motion.div
      animate={{ y: [0, 12, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      className="absolute -right-3 bottom-[18%] z-20 w-[174px] rounded-[22px] border border-white/60 bg-[#f7f3eb]/90 p-4 shadow-soft backdrop-blur-xl sm:w-[210px] lg:-right-16"
    >
      <div className="flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-sage text-white">
          <Sparkles size={16} />
        </span>
        <span className="rounded-full bg-white px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-sage">
          Editor approved
        </span>
      </div>
      <p className="mt-4 font-serif text-xl text-ink sm:text-2xl">9.4</p>
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/50">
        Curated score
      </p>
      <div className="mt-3 flex gap-1">
        {[92, 82, 96, 88].map((width) => (
          <span
            key={width}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10"
          >
            <span
              className="block h-full rounded-full bg-clay"
              style={{ width: `${width}%` }}
            />
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-linen pb-20 pt-28 text-ink dark:bg-[#11110f] dark:text-white lg:flex lg:items-center lg:pb-12"
    >
      <div className="hero-grid absolute inset-0 opacity-60 dark:opacity-20" />
      <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#d9c8b2]/45 blur-[120px] dark:bg-clay/10" />
      <div className="absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full bg-[#b8c3b1]/40 blur-[130px] dark:bg-sage/10" />

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-12">
        <motion.div style={{ y: contentY }} className="relative z-10 pt-8 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/55 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/70 backdrop-blur dark:border-white/15 dark:bg-white/5 dark:text-white/70"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-clay" />
            </span>
            The considered life, edited
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl font-serif text-[clamp(4.3rem,8.7vw,9rem)] font-medium leading-[0.78] tracking-[-0.055em]"
          >
            Fewer,
            <span className="ml-[0.38em] block italic text-clay">better</span>
            things.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-9 max-w-xl text-base leading-8 text-ink/65 dark:text-white/60 sm:text-lg"
          >
            A discerning edit of fashion, beauty, home, and everyday rituals—
            selected for how beautifully they live, not how loudly they launch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#journal"
              className="button-shine group inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-ink px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition hover:-translate-y-1 hover:shadow-xl dark:bg-white dark:text-ink"
            >
              Explore the latest edit
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#about"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-black/15 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] transition hover:-translate-y-1 hover:bg-white dark:border-white/20 dark:hover:bg-white/10"
            >
              Our philosophy
              <ArrowDown
                size={14}
                className="transition-transform group-hover:translate-y-1"
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 flex max-w-xl flex-wrap items-center gap-x-7 gap-y-4 border-t border-black/10 pt-6 dark:border-white/10"
          >
            {[
              ["04", "point review"],
              ["06", "life categories"],
              ["01", "thoughtful edit"]
            ].map(([value, label]) => (
              <div key={label} className="flex items-baseline gap-2">
                <span className="font-serif text-2xl">{value}</span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/45 dark:text-white/40">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: visualY }}
          className="relative mx-auto w-full max-w-[690px] pb-14 lg:pb-0"
        >
          <div className="relative mx-auto aspect-[0.85] w-[78%] overflow-hidden rounded-[44px] border-[8px] border-white/45 shadow-[0_40px_100px_rgba(36,32,25,0.18)] dark:border-white/10 sm:aspect-[0.92]">
            <Image
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=90"
              alt="Curated neutral fashion collection in a bright studio"
              fill
              priority
              sizes="(max-width: 1024px) 75vw, 38vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/10" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white sm:p-9">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/70">
                  Edition No. 24
                </p>
                <p className="mt-2 font-serif text-3xl sm:text-4xl">
                  The autumn reset
                </p>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/35 bg-white/15 backdrop-blur">
                <ArrowUpRight size={18} />
              </span>
            </div>
          </div>
          <ProductCard />
          <ReviewCard />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            className="absolute -right-4 top-[4%] hidden h-24 w-24 place-items-center rounded-full border border-ink/15 text-ink dark:border-white/20 dark:text-white sm:grid"
          >
            <svg viewBox="0 0 100 100" className="absolute h-full w-full">
              <defs>
                <path
                  id="circlePath"
                  d="M 50, 50 m -33, 0 a 33,33 0 1,1 66,0 a 33,33 0 1,1 -66,0"
                />
              </defs>
              <text className="fill-current text-[8px] font-semibold uppercase tracking-[0.19em]">
                <textPath href="#circlePath">
                  Chosen with care · made to last ·
                </textPath>
              </text>
            </svg>
            <Check size={17} />
          </motion.div>

          <div className="absolute -bottom-3 left-[12%] hidden items-center gap-2 rounded-full border border-white/50 bg-white/75 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.13em] text-ink shadow-soft backdrop-blur sm:flex">
            <Clock3 size={13} className="text-clay" />
            New edit every Sunday
          </div>
        </motion.div>
      </div>
    </section>
  );
}
