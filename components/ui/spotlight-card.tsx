"use client";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function SpotlightCard({ children, className, glow = "rgba(235,117,53,0.18)" }: { children: React.ReactNode; className?: string; glow?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      className={cn("group relative overflow-hidden rounded-2xl", className)}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(380px circle at var(--x) var(--y), ${glow}, transparent 70%)` }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
