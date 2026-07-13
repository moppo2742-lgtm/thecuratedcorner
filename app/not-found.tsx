import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-linen px-5 text-ink dark:bg-[#11110f] dark:text-white">
      <div className="hero-grid absolute inset-0" />
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-clay/15 blur-[100px]" />
      <div className="relative max-w-xl text-center">
        <div className="mb-12 flex justify-center">
          <Logo />
        </div>
        <Compass className="mx-auto text-clay" size={34} strokeWidth={1.3} />
        <p className="mt-7 font-serif text-8xl italic text-clay">404</p>
        <h1 className="mt-5 font-serif text-5xl leading-none sm:text-6xl">
          This corner is still being curated.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-ink/55 dark:text-white/50">
          The page you were looking for has moved, changed, or was simply not worth
          keeping.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white dark:bg-white dark:text-ink"
        >
          <ArrowLeft size={14} /> Return home
        </Link>
      </div>
    </main>
  );
}
