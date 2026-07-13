import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";

export function LegalPage({
  eyebrow,
  title,
  updated,
  children
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-linen text-ink dark:bg-[#11110f] dark:text-white">
      <header className="border-b border-black/[0.07] dark:border-white/10">
        <div className="mx-auto flex h-20 max-w-[1120px] items-center justify-between px-5 sm:px-8">
          <Logo />
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em]"
          >
            <ArrowLeft size={13} /> Back home
          </Link>
        </div>
      </header>
      <article className="mx-auto max-w-[820px] px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-clay">
          {eyebrow}
        </p>
        <h1 className="mt-5 font-serif text-6xl leading-none tracking-[-0.035em] sm:text-7xl">
          {title}
        </h1>
        <p className="mt-5 text-xs text-ink/40 dark:text-white/35">
          Last updated {updated}
        </p>
        <div className="legal-copy mt-14 space-y-9 text-sm leading-8 text-ink/60 dark:text-white/55">
          {children}
        </div>
      </article>
    </main>
  );
}
