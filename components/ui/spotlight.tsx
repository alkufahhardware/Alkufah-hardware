"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Animated light beams — port of the 21st.dev / Aceternity "Spotlight" */
export function Spotlight({ className }: { className?: string }) {
  const beam = (rotate: number, x: string, delay: number, color: string) => (
    <motion.div
      initial={{ opacity: 0, x: rotate < 0 ? -120 : 120 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-0 h-[180%] w-[38rem]"
      style={{ left: x, transform: `rotate(${rotate}deg)`, transformOrigin: "top center" }}
    >
      <motion.div
        animate={{ x: [0, rotate < 0 ? 60 : -60, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="h-full w-full"
        style={{ background: `radial-gradient(50% 50% at 50% 0%, ${color} 0%, transparent 80%)`, filter: "blur(10px)" }}
      />
    </motion.div>
  );
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {beam(-28, "-10%", 0.2, "rgba(235,117,53,0.22)")}
      {beam(-18, "10%", 0.45, "rgba(255,255,255,0.08)")}
      {beam(24, "62%", 0.35, "rgba(56,152,196,0.16)")}
    </div>
  );
}
