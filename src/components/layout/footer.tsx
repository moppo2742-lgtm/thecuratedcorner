"use client";

import Link from "next/link";
import { useState } from "react";
import { Instagram, Twitter, Youtube, Facebook, Linkedin, Send, Check } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/ui/logo";

const footerNav = [
  {
    heading: "Explore",
    links: [
      { label: "About", href: "#about" },
      { label: "Curated Edits", href: "#services" },
      { label: "Collections", href: "#portfolio" },
      { label: "Journal", href: "#blog" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Affiliate Disclosure", href: "#" },
      { label: "Cookie Settings", href: "#" },
    ],
  },
];

const socials = [
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function Footer() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-border bg-muted/30">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="container relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              An editorial destination for handpicked fashion, beauty, and lifestyle finds —
              thoughtfully sourced, honestly reviewed, refreshed every week.
            </p>

            <form
              className="mt-6"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <label htmlFor="footer-email" className="text-sm font-medium">
                Join the weekly edit
              </label>
              <div className="mt-2 flex items-center gap-2 rounded-full border border-border bg-background p-1.5 shadow-soft focus-within:ring-2 focus-within:ring-ring">
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
                >
                  {submitted ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                </button>
              </div>
              {submitted && (
                <p className="mt-2 text-xs text-primary">Thanks — check your inbox to confirm.</p>
              )}
            </form>
          </div>

          {footerNav.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
