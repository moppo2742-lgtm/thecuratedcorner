"use client";

import { ArrowRight, Instagram, Linkedin, Mail, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = encodeURIComponent(String(form.get("email")));
    window.location.href = `mailto:hello@thecuratedcorner.com?subject=Sunday%20note%20subscription&body=Please%20add%20${email}%20to%20the%20Sunday%20note.`;
    setSubscribed(true);
  }

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-clay">
              The Sunday note
            </p>
            <h2 className="mt-5 max-w-2xl font-serif text-5xl leading-[0.95] tracking-[-0.035em] sm:text-6xl">
              One beautiful email.
              <br />
              <span className="italic text-[#e8d4b6]">Zero inbox noise.</span>
            </h2>
          </div>
          <div>
            <p className="mb-5 max-w-md text-sm leading-7 text-white/50">
              New finds, enduring ideas, and the occasional thing too good to keep
              to ourselves.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-5 py-4 text-sm text-white/70">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-sage">
                  <Send size={12} />
                </span>
                Your email app is ready to complete your subscription.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 rounded-[28px] border border-white/15 bg-white/[0.05] p-2 sm:flex-row sm:rounded-full"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Your email address"
                  className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-white/30"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[9px] font-bold uppercase tracking-[0.15em] text-ink transition hover:bg-[#e8d4b6]"
                >
                  Join the list <ArrowRight size={13} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr]">
          <div>
            <Logo inverse />
            <p className="mt-6 max-w-xs text-sm leading-7 text-white/40">
              A discerning edit of fashion, beauty, home, and the rituals that make
              everyday life feel considered.
            </p>
            <div className="mt-7 flex gap-2">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Mail, label: "Email" }
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href={
                    label === "Email"
                      ? "mailto:hello@thecuratedcorner.com"
                      : label === "Instagram"
                        ? "https://www.instagram.com/thecuratedcorner"
                        : "https://www.linkedin.com/company/the-curated-corner"
                  }
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noreferrer"}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/60 transition hover:border-white hover:bg-white hover:text-ink"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn
            title="Explore"
            links={[
              ["About", "#about"],
              ["Services", "#services"],
              ["Journal", "#journal"],
              ["Membership", "#membership"]
            ]}
          />
          <FooterColumn
            title="Categories"
            links={[
              ["Fashion", "#journal"],
              ["Beauty", "#journal"],
              ["Home", "#journal"],
              ["Wellness", "#journal"]
            ]}
          />
          <FooterColumn
            title="Company"
            links={[
              ["Contact", "#contact"],
              ["Privacy", "/privacy-policy"],
              ["Disclosure", "/affiliate-disclosure"],
              ["Accessibility", "#contact"]
            ]}
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-7 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/25 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} The Curated Corner. All rights reserved.</p>
          <p>Chosen slowly. Shared thoughtfully.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/30">
        {title}
      </p>
      <ul className="mt-5 space-y-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-sm text-white/60 transition hover:text-white"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
