"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "tcc-cookie-consent";

export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const t = setTimeout(() => setOpen(true), 1200);
        return () => clearTimeout(t);
      }
    } catch {
      /* localStorage unavailable — skip banner */
    }
  }, []);

  const decide = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: "spring", stiffness: 200, damping: 26 }}
          className="fixed inset-x-4 bottom-4 z-[85] mx-auto max-w-xl sm:inset-x-6"
        >
          <div className="glass-strong relative overflow-hidden rounded-2xl p-5 shadow-lift sm:p-6">
            <button
              type="button"
              onClick={() => decide("declined")}
              aria-label="Dismiss"
              className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Cookie className="h-5 w-5" />
              </span>
              <div className="pr-6">
                <h2 className="font-display text-lg font-semibold">We value your privacy</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  We use cookies to personalise your edits and analyse traffic. You can accept all
                  or continue with only what&apos;s essential.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button size="sm" onClick={() => decide("accepted")}>
                    Accept all
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => decide("declined")}>
                    Essential only
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
