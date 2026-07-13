"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Compass,
  Diamond,
  Eye,
  Feather,
  Gem,
  Heart,
  Instagram,
  Leaf,
  Linkedin,
  Mail,
  MapPin,
  Quote,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  WandSparkles
} from "lucide-react";
import Image from "next/image";
import { FormEvent, useState } from "react";
import {
  articles,
  faqs,
  portfolioItems,
  trustedNames
} from "@/data/site";
import { Reveal } from "@/components/reveal";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-clay">
      <span className="h-px w-8 bg-clay/60" />
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  light = false
}: {
  eyebrow: string;
  title: React.ReactNode;
  copy?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div className={align === "center" ? "flex justify-center" : ""}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2
        className={`font-serif text-5xl leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-7xl ${
          light ? "text-white" : "text-ink dark:text-white"
        }`}
      >
        {title}
      </h2>
      {copy && (
        <p
          className={`mt-6 max-w-2xl text-base leading-8 ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/60" : "text-ink/60 dark:text-white/55"}`}
        >
          {copy}
        </p>
      )}
    </div>
  );
}

export function TrustedBy() {
  const repeatedNames = [...trustedNames, ...trustedNames];

  return (
    <section
      aria-label="Brands we curate from"
      className="overflow-hidden border-y border-black/[0.07] bg-white py-7 dark:border-white/10 dark:bg-[#171714]"
    >
      <p className="mb-6 text-center text-[9px] font-bold uppercase tracking-[0.22em] text-ink/35 dark:text-white/30">
        Curating from names our readers already love
      </p>
      <div className="marquee-mask">
        <div className="flex w-max animate-marquee items-center">
          {repeatedNames.map((name, index) => (
            <div
              key={`${name}-${index}`}
              className="flex items-center px-8 text-sm font-semibold tracking-[0.16em] text-ink/45 dark:text-white/35 sm:px-12"
            >
              <span>{name}</span>
              <span className="ml-16 h-1 w-1 rounded-full bg-clay/60 sm:ml-24" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const timeline = [
    {
      label: "The origin",
      copy: "A shared note of the pieces we kept recommending to friends."
    },
    {
      label: "The method",
      copy: "A clear editorial framework for separating lasting value from noise."
    },
    {
      label: "The community",
      copy: "Curious readers shaping each new edit with thoughtful questions."
    },
    {
      label: "The corner, today",
      copy: "A calmer destination for discovering what is genuinely worth it."
    }
  ];

  return (
    <section id="about" className="section-shell bg-white dark:bg-[#171714]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-24">
          <Reveal className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Why we exist"
              title={
                <>
                  Taste is personal.
                  <br />
                  <span className="italic text-clay">Quality isn’t.</span>
                </>
              }
              copy="The Curated Corner was created as an antidote to endless choice. We research deeply, edit honestly, and share only the things we would recommend without hesitation."
            />
            <div className="mt-10 grid grid-cols-2 gap-3">
              <div className="rounded-[26px] bg-linen p-6 dark:bg-white/[0.05]">
                <Eye className="mb-8 text-clay" size={22} />
                <p className="font-serif text-3xl text-ink dark:text-white">Clear eye</p>
                <p className="mt-2 text-sm leading-6 text-ink/50 dark:text-white/45">
                  Design with discernment.
                </p>
              </div>
              <div className="rounded-[26px] bg-sage p-6 text-white">
                <Heart className="mb-8" size={22} />
                <p className="font-serif text-3xl">Warm voice</p>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  Advice without judgment.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[36px] bg-ink p-7 text-white sm:p-10 lg:p-12">
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />
              <p className="max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
                “We believe the most luxurious thing is not owning more. It is
                knowing <span className="italic text-[#e0c7a5]">what matters.</span>”
              </p>

              <div className="mt-14">
                {timeline.map((item, index) => (
                  <div key={item.label} className="group grid grid-cols-[44px_1fr] gap-5">
                    <div className="flex flex-col items-center">
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-[10px] font-semibold transition group-hover:border-clay group-hover:bg-clay">
                        0{index + 1}
                      </span>
                      {index < timeline.length - 1 && (
                        <span className="my-2 h-full min-h-14 w-px bg-white/12" />
                      )}
                    </div>
                    <div className="pb-8">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
                        {item.label}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-white/50">
                        {item.copy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-8">
                {[
                  ["Design", "Does it delight?"],
                  ["Utility", "Does it work?"],
                  ["Longevity", "Will it last?"]
                ].map(([title, copy]) => (
                  <div key={title}>
                    <p className="font-serif text-lg sm:text-2xl">{title}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.13em] text-white/35">
                      {copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const services = [
    {
      icon: Compass,
      number: "01",
      title: "Editorial curation",
      copy: "Deeply researched seasonal edits across style, beauty, interiors, and considered living.",
      accent: "bg-[#eee8dc]"
    },
    {
      icon: ShoppingBag,
      number: "02",
      title: "Personal edits",
      copy: "A one-to-one shortlist shaped around your taste, real life, priorities, and budget.",
      accent: "bg-[#dce2da]"
    },
    {
      icon: Gem,
      number: "03",
      title: "Brand stories",
      copy: "Elegant editorial partnerships for thoughtful products with something true to say.",
      accent: "bg-[#eadbd4]"
    },
    {
      icon: WandSparkles,
      number: "04",
      title: "Curated collections",
      copy: "Distinctive product selections and narrative direction for launches, gifting, and retail.",
      accent: "bg-[#e6e3df]"
    }
  ];

  return (
    <section id="services" className="section-shell bg-linen dark:bg-[#11110f]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What we curate"
              title={
                <>
                  Considered by us.
                  <br />
                  <span className="italic text-clay">Made useful for you.</span>
                </>
              }
            />
            <p className="max-w-sm text-sm leading-7 text-ink/55 dark:text-white/50">
              From one perfect recommendation to a complete editorial world, every
              project begins with restraint, relevance, and a strong point of view.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <a
                  href="#contact"
                  className="service-card group relative flex min-h-[355px] flex-col overflow-hidden rounded-[30px] border border-black/[0.07] bg-white p-7 transition duration-500 hover:-translate-y-2 hover:shadow-soft dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div
                    className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${service.accent} opacity-70 blur-2xl transition-transform duration-700 group-hover:scale-150 dark:opacity-20`}
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white transition duration-500 group-hover:rotate-6 group-hover:scale-110 dark:bg-white dark:text-ink">
                      <Icon size={20} />
                    </span>
                    <span className="font-serif text-xl text-ink/25 dark:text-white/20">
                      {service.number}
                    </span>
                  </div>
                  <div className="relative mt-auto">
                    <h3 className="font-serif text-3xl text-ink dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-ink/50 dark:text-white/45">
                      {service.copy}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink dark:text-white">
                      Learn more
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Features() {
  const benefits = [
    {
      title: "Independent judgment",
      copy: "The recommendation leads. The relationship never does."
    },
    {
      title: "Human research",
      copy: "Real context, thoughtful comparison, and an editor’s point of view."
    },
    {
      title: "Useful restraint",
      copy: "Shortlists designed to end the search—not send you into another tab."
    },
    {
      title: "Beautifully practical",
      copy: "Every find must work in real routines, homes, wardrobes, and budgets."
    }
  ];

  return (
    <section className="overflow-hidden bg-sage py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-12">
        <Reveal className="relative">
          <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-white/10 blur-[80px]" />
          <div className="relative mx-auto max-w-[540px]">
            <div className="relative overflow-hidden rounded-[38px] border border-white/20 bg-white/10 p-4 shadow-[0_40px_100px_rgba(20,30,20,0.25)] backdrop-blur">
              <div className="relative aspect-[1.08] overflow-hidden rounded-[28px]">
                <Image
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85"
                  alt="Quiet, carefully arranged modern retail interior"
                  fill
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/20 bg-black/25 p-4 backdrop-blur-lg">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/60">
                      The curation lens
                    </p>
                    <p className="mt-1 font-serif text-2xl">Worth a closer look</p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-sage">
                    <Search size={17} />
                  </span>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-2, 0, -2] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-3 top-12 hidden w-44 rounded-[22px] bg-[#f5f2eb] p-4 text-ink shadow-soft sm:block lg:-left-12"
            >
              <div className="mb-4 flex items-center justify-between">
                <Leaf size={17} className="text-sage" />
                <span className="text-[8px] font-bold uppercase tracking-[0.13em] text-sage">
                  Material
                </span>
              </div>
              <p className="font-serif text-xl">Made to endure</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
                <div className="h-full w-[91%] rounded-full bg-sage" />
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 11, 0], rotate: [2, 0, 2] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 bottom-9 hidden rounded-[22px] bg-white p-4 text-ink shadow-soft sm:block lg:-right-9"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-clay/15 text-clay">
                  <Diamond size={17} />
                </span>
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.13em] text-ink/40">
                    Editor note
                  </p>
                  <p className="mt-1 text-xs font-semibold">Quietly exceptional</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading
            eyebrow="The difference"
            title={
              <>
                Less algorithm.
                <br />
                <span className="italic text-[#e8d4b6]">More instinct.</span>
              </>
            }
            copy="We use a consistent framework, but curation is not a formula. It is the combination of research, experience, taste, and knowing when something simply feels right."
            light
          />
          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex gap-3"
              >
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#e8d4b6]" size={19} />
                <div>
                  <h3 className="text-sm font-semibold">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/55">{benefit.copy}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <a
            href="#process"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/25 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] transition hover:bg-white hover:text-sage"
          >
            See our process <ArrowRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Portfolio() {
  const filters = ["All", "Fashion", "Beauty", "Home", "Wellness", "Lifestyle"];
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredItems =
    activeFilter === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <section id="journal" className="section-shell bg-white dark:bg-[#171714]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Selected stories"
              title={
                <>
                  The latest from
                  <br />
                  <span className="italic text-clay">the corner.</span>
                </>
              }
            />
            <div
              className="flex max-w-full gap-2 overflow-x-auto pb-2"
              role="group"
              aria-label="Filter stories by category"
            >
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                  className={`whitespace-nowrap rounded-full px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.14em] transition ${
                    activeFilter === filter
                      ? "bg-ink text-white dark:bg-white dark:text-ink"
                      : "border border-black/10 text-ink/55 hover:border-ink/30 dark:border-white/15 dark:text-white/55"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <motion.div layout className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.article
                layout
                key={item.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className={`group relative overflow-hidden rounded-[30px] ${
                  item.size === "large" && activeFilter === "All"
                    ? "md:row-span-2"
                    : ""
                }`}
              >
                <div
                  className={`relative ${
                    item.size === "large" && activeFilter === "All"
                      ? "min-h-[500px] lg:min-h-[630px]"
                      : "min-h-[360px]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} editorial story`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                    <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.16em] backdrop-blur">
                      {item.category}
                    </span>
                    <h3 className="mt-4 max-w-xs font-serif text-3xl leading-none sm:text-4xl">
                      {item.title}
                    </h3>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-xs text-white/60">{item.kicker}</p>
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-white/30 transition group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                </div>
                {index === 0 && activeFilter === "All" && (
                  <span className="absolute left-6 top-6 rounded-full bg-[#f5f2eb] px-3 py-2 text-[8px] font-bold uppercase tracking-[0.15em] text-ink">
                    Cover story
                  </span>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    {
      icon: Search,
      title: "We notice",
      copy: "A product, question, or changing ritual catches our editorial eye."
    },
    {
      icon: CircleDollarSign,
      title: "We compare",
      copy: "We study quality, context, alternatives, real value, and the fine print."
    },
    {
      icon: Feather,
      title: "We refine",
      copy: "The longlist becomes a focused edit with a clear reason for every choice."
    },
    {
      icon: Sparkles,
      title: "We share",
      copy: "You receive a calm, useful recommendation—beautifully presented."
    }
  ];

  return (
    <section id="process" className="section-shell bg-linen dark:bg-[#11110f]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                Curiosity in.
                <br />
                <span className="italic text-clay">Clarity out.</span>
              </>
            }
            copy="Our process is rigorous enough to build trust and simple enough to keep the recommendation human."
            align="center"
          />
        </Reveal>
        <div className="relative mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-black/10 dark:bg-white/10 lg:block">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="h-full origin-left bg-clay"
            />
          </div>
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 0.08}>
                <div className="relative rounded-[28px] border border-black/[0.07] bg-white p-7 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-lg dark:bg-white dark:text-ink">
                      <Icon size={19} />
                    </span>
                    <span className="font-serif text-4xl text-ink/10 dark:text-white/10">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-10 font-serif text-3xl text-ink dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-ink/50 dark:text-white/45">
                    {step.copy}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "It feels like getting a note from the most discerning friend you have—warm, specific, and free of the usual noise.",
    name: "Amelia R.",
    role: "Inner Circle reader",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85"
  },
  {
    quote:
      "The seasonal wardrobe edit saved me hours and made every piece I already owned feel more useful. That is rare.",
    name: "Sofia M.",
    role: "Concierge member",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85"
  },
  {
    quote:
      "Beautiful enough to inspire me, grounded enough to trust. The recommendations consistently earn their place.",
    name: "Elena K.",
    role: "Weekly edit subscriber",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=85"
  }
];

export function Testimonials() {
  const [active, setActive] = useState(0);

  function go(direction: number) {
    setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  }

  const testimonial = testimonials[active];

  return (
    <section className="overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex items-center justify-between">
            <Eyebrow>Reader notes</Eyebrow>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition hover:bg-white hover:text-ink"
              >
                <ArrowLeft size={17} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition hover:bg-white hover:text-ink"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          <div className="relative mt-9 min-h-[380px] overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.04] p-7 sm:p-12 lg:p-16">
            <Quote
              className="absolute right-8 top-8 text-white/[0.05] sm:right-12 sm:top-10"
              size={120}
              strokeWidth={1}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex gap-1 text-[#d9b77f]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} size={14} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="mt-8 max-w-4xl font-serif text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-10 flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={testimonial.image}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{testimonial.name}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-white/40">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-8 right-8 hidden gap-2 sm:flex">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`View testimonial ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    active === index ? "w-8 bg-clay" : "w-2 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Pricing() {
  const plans = [
    {
      name: "The Edit",
      price: "Free",
      cadence: "forever",
      copy: "A thoughtful introduction to the corner.",
      features: [
        "Sunday edit preview",
        "Selected public guides",
        "Monthly field notes",
        "Curated inbox inspiration"
      ],
      cta: "Subscribe free"
    },
    {
      name: "Inner Circle",
      price: "$12",
      cadence: "per month",
      copy: "The complete editorial experience.",
      features: [
        "The complete weekly edit",
        "Private seasonal guides",
        "Early access to limited finds",
        "Member-only requests",
        "Full archive access"
      ],
      cta: "Join Inner Circle",
      featured: true
    },
    {
      name: "Concierge",
      price: "$39",
      cadence: "per month",
      copy: "Personal curation, made around you.",
      features: [
        "Everything in Inner Circle",
        "Monthly personal edit",
        "Priority curation requests",
        "One-to-one recommendation notes",
        "Pause or cancel anytime"
      ],
      cta: "Choose Concierge"
    }
  ];

  return (
    <section id="membership" className="section-shell bg-white dark:bg-[#171714]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Membership"
            title={
              <>
                More signal.
                <br />
                <span className="italic text-clay">Less searching.</span>
              </>
            }
            copy="Begin with the Sunday note or come closer for complete edits, private guides, and personal curation."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.08} className="h-full">
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-[32px] p-7 sm:p-9 ${
                  plan.featured
                    ? "bg-ink text-white shadow-[0_35px_100px_rgba(24,24,20,0.2)] lg:-translate-y-3"
                    : "border border-black/[0.08] bg-linen text-ink dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                }`}
              >
                {plan.featured && (
                  <div className="absolute right-0 top-0 rounded-bl-2xl bg-clay px-4 py-2.5 text-[8px] font-bold uppercase tracking-[0.16em]">
                    Most considered
                  </div>
                )}
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay">
                  {plan.name}
                </p>
                <div className="mt-7 flex items-end gap-2">
                  <p className="font-serif text-6xl">{plan.price}</p>
                  <p className={`pb-2 text-xs ${plan.featured ? "text-white/45" : "text-ink/40 dark:text-white/40"}`}>
                    / {plan.cadence}
                  </p>
                </div>
                <p className={`mt-5 text-sm leading-7 ${plan.featured ? "text-white/55" : "text-ink/50 dark:text-white/45"}`}>
                  {plan.copy}
                </p>
                <div className={`my-7 h-px ${plan.featured ? "bg-white/10" : "bg-black/[0.08] dark:bg-white/10"}`} />
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          plan.featured
                            ? "bg-clay text-white"
                            : "bg-sage/15 text-sage dark:bg-sage/30 dark:text-white"
                        }`}
                      >
                        <Check size={11} strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-9 inline-flex items-center justify-center gap-2 rounded-full px-5 py-4 text-[10px] font-bold uppercase tracking-[0.16em] transition hover:-translate-y-1 ${
                    plan.featured
                      ? "bg-white text-ink hover:bg-[#e8d4b6]"
                      : "bg-ink text-white dark:bg-white dark:text-ink"
                  }`}
                >
                  {plan.cta} <ArrowUpRight size={14} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 overflow-hidden rounded-[28px] border border-black/[0.08] dark:border-white/10">
            <div className="grid grid-cols-[1.45fr_repeat(3,0.7fr)] bg-linen px-5 py-4 text-[8px] font-bold uppercase tracking-[0.14em] text-ink/40 dark:bg-white/[0.04] dark:text-white/35 sm:px-7">
              <span>Compare membership</span>
              <span className="text-center">Edit</span>
              <span className="text-center">Inner</span>
              <span className="text-center">Concierge</span>
            </div>
            {[
              ["Weekly editorial", true, true, true],
              ["Seasonal guides", false, true, true],
              ["Full archive", false, true, true],
              ["Personal monthly edit", false, false, true]
            ].map(([feature, edit, inner, concierge]) => (
              <div
                key={String(feature)}
                className="grid grid-cols-[1.45fr_repeat(3,0.7fr)] items-center border-t border-black/[0.07] px-5 py-4 text-xs text-ink dark:border-white/10 dark:text-white sm:px-7"
              >
                <span className="pr-3">{feature}</span>
                {[edit, inner, concierge].map((included, index) => (
                  <span key={index} className="flex justify-center">
                    {included ? (
                      <CheckCircle2 size={16} className="text-sage dark:text-[#a9b5a5]" />
                    ) : (
                      <span className="h-px w-3 bg-ink/15 dark:bg-white/15" />
                    )}
                    <span className="sr-only">{included ? "Included" : "Not included"}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[9px] font-bold uppercase tracking-[0.14em] text-ink/35 dark:text-white/30">
            <span className="flex items-center gap-2">
              <BadgeCheck size={14} /> Independent recommendations
            </span>
            <span className="flex items-center gap-2">
              <Users size={14} /> Built for thoughtful readers
            </span>
            <span className="flex items-center gap-2">
              <Leaf size={14} /> Cancel anytime
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-shell bg-linen dark:bg-[#11110f]">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Good questions"
            title={
              <>
                A little more
                <br />
                <span className="italic text-clay">clarity.</span>
              </>
            }
            copy="Everything you may want to know before pulling up a chair."
          />
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink dark:text-white"
          >
            Ask us anything <ArrowRight size={14} />
          </a>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/10 dark:border-white/10">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-serif text-xl text-ink dark:text-white sm:text-2xl">
                      {faq.question}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/10 text-ink transition duration-300 dark:border-white/15 dark:text-white ${
                        isOpen ? "rotate-180 bg-ink text-white dark:bg-white dark:text-ink" : ""
                      }`}
                    >
                      <ChevronDown size={15} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 pr-10 text-sm leading-7 text-ink/55 dark:text-white/50">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function BlogPreview() {
  return (
    <section className="section-shell bg-white dark:bg-[#171714]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="From the journal"
              title={
                <>
                  Ideas to live with,
                  <br />
                  <span className="italic text-clay">not scroll past.</span>
                </>
              }
            />
            <a
              href="#journal"
              className="inline-flex w-fit items-center gap-2 border-b border-ink pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink dark:border-white dark:text-white"
            >
              Read all stories <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={article.title} delay={index * 0.08}>
              <article className="group">
                <a href="#journal" className="block">
                  <div className="relative aspect-[1.18] overflow-hidden rounded-[26px] bg-linen">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-ink backdrop-blur">
                      {article.category}
                    </span>
                  </div>
                  <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.15em] text-ink/35 dark:text-white/35">
                    {article.readTime}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight text-ink transition group-hover:text-clay dark:text-white sm:text-3xl">
                    {article.title}
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-ink dark:text-white">
                    Continue reading
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `${String(form.get("interest"))} enquiry from ${String(form.get("name"))}`
    );
    const body = encodeURIComponent(
      `Name: ${String(form.get("name"))}\nEmail: ${String(
        form.get("email")
      )}\nInterest: ${String(form.get("interest"))}\n\n${String(
        form.get("message")
      )}`
    );
    window.location.href = `mailto:hello@thecuratedcorner.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="bg-linen py-24 dark:bg-[#11110f] sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-[38px] bg-[#ded8cc] dark:bg-[#20201c]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="p-7 sm:p-10 lg:p-14">
              <SectionHeading
                eyebrow="Come say hello"
                title={
                  <>
                    A good conversation
                    <br />
                    <span className="italic text-clay">starts here.</span>
                  </>
                }
                copy="Have a curation question, a thoughtful brand, or simply something worth sharing? We would love to hear from you."
              />

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-10 rounded-[28px] bg-white p-8 dark:bg-white/[0.06]"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-sage text-white">
                      <Check size={20} />
                    </span>
                    <h3 className="mt-6 font-serif text-3xl text-ink dark:text-white">
                      Your email app is ready.
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-ink/50 dark:text-white/45">
                      Review and send the prepared message in your email app, and we
                      will be in touch with care.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-6 text-[9px] font-bold uppercase tracking-[0.16em] text-clay"
                    >
                      Send another note
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="mt-10 space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="sr-only" htmlFor="name">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        className="input-premium"
                      />
                      <label className="sr-only" htmlFor="email">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="Email address"
                        className="input-premium"
                      />
                    </div>
                    <label className="sr-only" htmlFor="interest">
                      What can we help with?
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      defaultValue=""
                      required
                      className="input-premium appearance-none"
                    >
                      <option value="" disabled>
                        What can we help with?
                      </option>
                      <option>Membership</option>
                      <option>Personal curation</option>
                      <option>Brand partnership</option>
                      <option>Editorial enquiry</option>
                      <option>Something else</option>
                    </select>
                    <label className="sr-only" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us a little more..."
                      className="input-premium resize-none"
                    />
                    <button
                      type="submit"
                      className="button-shine group inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-ink px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:-translate-y-1 dark:bg-white dark:text-ink sm:w-auto"
                    >
                      Send your note
                      <Send size={14} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </Reveal>

            <div className="relative min-h-[500px] overflow-hidden bg-sage lg:min-h-full">
              <div className="map-pattern absolute inset-0 opacity-30" />
              <div className="absolute -left-10 top-10 h-60 w-60 rounded-full border border-white/10" />
              <div className="absolute bottom-[-80px] right-[-50px] h-80 w-80 rounded-full border border-white/10" />

              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute left-[32%] top-[28%]"
              >
                <span className="relative flex h-6 w-6">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e8d4b6] opacity-50" />
                  <span className="relative grid h-6 w-6 place-items-center rounded-full bg-[#e8d4b6] text-sage">
                    <MapPin size={12} />
                  </span>
                </span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, delay: 0.6 }}
                className="absolute right-[25%] top-[45%]"
              >
                <span className="relative flex h-6 w-6">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-40" />
                  <span className="relative grid h-6 w-6 place-items-center rounded-full bg-white text-sage">
                    <MapPin size={12} />
                  </span>
                </span>
              </motion.div>

              <div className="absolute inset-x-6 bottom-6 rounded-[28px] border border-white/20 bg-white/10 p-6 text-white backdrop-blur-xl sm:inset-x-10 sm:bottom-10 sm:p-8">
                <p className="font-serif text-3xl">Curating everywhere.</p>
                <p className="mt-2 max-w-md text-sm leading-6 text-white/55">
                  An independent digital editorial studio, connected to thoughtful
                  people and objects around the world.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="mailto:hello@thecuratedcorner.com"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.14em] transition hover:bg-white hover:text-sage"
                  >
                    <Mail size={13} /> Email us
                  </a>
                  <a
                    href="https://www.instagram.com/thecuratedcorner"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-sage"
                  >
                    <Instagram size={14} />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/the-curated-corner"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-sage"
                  >
                    <Linkedin size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
