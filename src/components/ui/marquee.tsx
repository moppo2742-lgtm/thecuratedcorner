import { cn } from "@/lib/utils";

/** Seamless CSS marquee — duplicates children so the loop is continuous. */
export function Marquee({
  children,
  className,
  duration = 32,
  reverse = false,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  reverse?: boolean;
}) {
  return (
    <div
      className={cn("marquee-paused group relative flex overflow-hidden", className)}
      style={
        {
          "--marquee-duration": `${duration}s`,
          maskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        } as React.CSSProperties
      }
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn(
            "flex shrink-0 items-center gap-12 pr-12 animate-marquee",
            reverse && "[animation-direction:reverse]"
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
