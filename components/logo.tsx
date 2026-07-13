import Link from "next/link";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="The Curated Corner home"
      className={`group inline-flex items-center gap-3 ${
        inverse ? "text-white" : "text-ink dark:text-white"
      }`}
    >
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-current/20">
        <span className="h-3.5 w-3.5 rounded-tl-full rounded-br-full bg-current transition-transform duration-500 group-hover:rotate-90" />
      </span>
      <span className="text-[11px] font-semibold uppercase leading-[1.15] tracking-[0.22em]">
        The Curated
        <br />
        Corner
      </span>
    </Link>
  );
}
