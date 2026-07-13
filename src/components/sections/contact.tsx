"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Check, Instagram, Twitter, Youtube } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const details = [
  { icon: Mail, label: "Email us", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: "Call us", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Visit the studio", value: siteConfig.address, href: "#" },
];

const socials = [
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative overflow-hidden bg-muted/25 py-24 lg:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Get in touch"
          title={
            <>
              Let&apos;s find your <span className="text-gradient">next favourite thing</span>
            </>
          }
          description="Questions, collaborations, or a personal shortlist request — we usually reply within a day."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {/* Form */}
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-3xl border border-border bg-card p-8 shadow-soft"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" id="name" placeholder="Jane Doe" />
                <Field label="Email" id="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="mt-5">
                <Field label="Subject" id="subject" placeholder="How can we help?" />
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Tell us a little about what you're looking for…"
                  className="w-full resize-none rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="mt-6">
                <Button type="submit" size="lg" className="w-full">
                  {sent ? (
                    <>
                      <Check className="h-4 w-4" /> Message sent
                    </>
                  ) : (
                    <>
                      Send message <Send className="h-4 w-4" />
                    </>
                  )}
                </Button>
                {sent && (
                  <p className="mt-3 text-center text-sm text-primary">
                    Thanks for reaching out — we&apos;ll be in touch shortly.
                  </p>
                )}
              </div>
            </form>
          </Reveal>

          {/* Details + map */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-6">
              <div className="grid gap-4">
                {details.map((d) => (
                  <a
                    key={d.label}
                    href={d.href}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                      <d.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {d.label}
                      </p>
                      <p className="text-sm font-medium">{d.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="relative flex-1 overflow-hidden rounded-3xl border border-border shadow-soft">
                <iframe
                  title="The Curated Corner studio location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-74.0100%2C40.7180%2C-73.9950%2C40.7280&layer=mapnik&marker=40.7230%2C-74.0025"
                  className="h-full min-h-[220px] w-full grayscale-[0.2]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-border" />
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-5">
                <span className="text-sm text-muted-foreground">Follow the edit</span>
                <div className="flex gap-2">
                  {socials.map((s) => (
                    <motion.a
                      key={s.label}
                      whileHover={{ y: -3 }}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <s.icon className="h-4 w-4" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  type = "text",
  placeholder,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}
