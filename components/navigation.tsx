"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/data/site";
import { Logo } from "@/components/logo";

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;
    setDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);

    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function toggleTheme() {
    const nextTheme = !dark;
    setDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    window.localStorage.setItem("theme", nextTheme ? "dark" : "light");
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-black/[0.06] bg-linen/80 shadow-[0_10px_35px_rgba(20,20,16,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-[#11110f]/80"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Logo />

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-underline text-[12px] font-semibold uppercase tracking-[0.15em] text-ink/70 transition-colors hover:text-ink dark:text-white/70 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-ink transition hover:-translate-y-0.5 hover:bg-white dark:border-white/15 dark:text-white dark:hover:bg-white/10"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a
            href="#membership"
            className="button-shine hidden overflow-hidden rounded-full bg-ink px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-white dark:text-ink sm:inline-flex"
          >
            Join the edit
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-ink dark:border-white/15 dark:text-white lg:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-black/[0.06] bg-linen/95 backdrop-blur-2xl dark:border-white/10 dark:bg-[#11110f]/95 lg:hidden"
          >
            <div className="flex flex-col px-5 py-6 sm:px-8">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-black/[0.06] py-4 font-serif text-3xl text-ink last:border-none dark:border-white/10 dark:text-white"
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href="#membership"
                onClick={() => setMenuOpen(false)}
                className="mt-5 rounded-full bg-ink px-5 py-4 text-center text-xs font-semibold uppercase tracking-[0.15em] text-white dark:bg-white dark:text-ink"
              >
                Join the edit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
