import type { Metadata } from "next";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative grid min-h-dvh place-items-center overflow-hidden px-6 py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div className="grid-mask absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.04)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.04)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="text-center">
        <p className="font-display text-[7rem] font-semibold leading-none tracking-tight text-gradient sm:text-[10rem]">
          404
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
          This corner is a little too curated
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          The page you&apos;re looking for has moved on to its next season. Let&apos;s get you back
          to the good stuff.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            <Home className="h-4 w-4" />
            Back home
          </Button>
          <Button href="/#portfolio" size="lg" variant="outline">
            <Search className="h-4 w-4" />
            Browse the edits
          </Button>
        </div>
      </div>
    </section>
  );
}
