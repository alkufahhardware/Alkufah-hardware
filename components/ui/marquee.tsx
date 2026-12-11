import { cn } from "@/lib/utils";
export function Marquee({ children, reverse, className, duration = 35, pauseOnHover = true }:
  { children: React.ReactNode; reverse?: boolean; className?: string; duration?: number; pauseOnHover?: boolean }) {
  return (
    <div className={cn("group flex overflow-hidden [--gap:2.5rem] gap-[var(--gap)]", className)} style={{ ["--duration" as string]: `${duration}s` }}>
      {[0, 1].map((k) => (
        <div key={k} aria-hidden={k === 1}
          className={cn("flex shrink-0 items-center justify-around gap-[var(--gap)] animate-marquee",
            reverse && "[animation-direction:reverse]", pauseOnHover && "group-hover:[animation-play-state:paused]")}>
          {children}
        </div>
      ))}
    </div>
  );
}
