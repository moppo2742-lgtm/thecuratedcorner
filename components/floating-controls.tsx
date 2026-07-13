"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Cookie, X } from "lucide-react";
import { useEffect, useState } from "react";

export function FloatingControls() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showCookies, setShowCookies] = useState(false);

  useEffect(() => {
    setShowCookies(!window.localStorage.getItem("cookie-consent"));
    const onScroll = () => setShowBackToTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function acceptCookies(value: "accepted" | "essential") {
    window.localStorage.setItem("cookie-consent", value);
    setShowCookies(false);
  }

  return (
    <>
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-black/10 bg-white/85 text-ink shadow-lg backdrop-blur transition hover:-translate-y-1 dark:border-white/15 dark:bg-[#22221e]/85 dark:text-white sm:bottom-7 sm:right-7"
          >
            <ArrowUp size={17} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCookies && (
          <motion.aside
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            aria-label="Cookie preferences"
            className="fixed bottom-5 left-5 right-5 z-50 mx-auto max-w-xl rounded-[26px] border border-black/10 bg-white/90 p-5 text-ink shadow-[0_25px_90px_rgba(20,20,15,0.22)] backdrop-blur-2xl dark:border-white/15 dark:bg-[#22221e]/95 dark:text-white sm:bottom-7 sm:left-7 sm:right-auto"
          >
            <button
              type="button"
              onClick={() => acceptCookies("essential")}
              aria-label="Close cookie banner"
              className="absolute right-4 top-4 text-ink/35 transition hover:text-ink dark:text-white/35 dark:hover:text-white"
            >
              <X size={16} />
            </button>
            <div className="flex gap-4 pr-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-linen text-clay dark:bg-white/10">
                <Cookie size={17} />
              </span>
              <div>
                <p className="font-serif text-xl">A more considered experience</p>
                <p className="mt-2 text-xs leading-5 text-ink/50 dark:text-white/45">
                  We use essential cookies and, with your permission, quiet analytics
                  to understand what our readers value.
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => acceptCookies("essential")}
                className="rounded-full border border-black/10 px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.14em] dark:border-white/15"
              >
                Essentials only
              </button>
              <button
                type="button"
                onClick={() => acceptCookies("accepted")}
                className="rounded-full bg-ink px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white dark:bg-white dark:text-ink"
              >
                Accept all
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
