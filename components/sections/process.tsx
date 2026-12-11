"use client";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { FileText, MessageSquareQuote, PackageCheck, Truck } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

const steps = [
  { icon: FileText, t: "Send your requirement", d: "Part number, size, drawing or a photo of the worn tool, on WhatsApp or email." },
  { icon: MessageSquareQuote, t: "Get a same-day quote", d: "We match the right tooling and brand, with price and availability." },
  { icon: PackageCheck, t: "Confirm & pick up", d: "Collect from our Sharjah shop or have it packed for dispatch." },
  { icon: Truck, t: "Delivered across UAE", d: "Free shipping on orders above AED 500." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <BlurFade>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-orange">/ 04 — How it works</p>
        <h2 className="mt-3 font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">Quote to delivery</h2>
      </BlurFade>
      <div ref={ref} className="relative mt-14 grid gap-10 md:grid-cols-4">
        <div className="absolute left-0 right-0 top-7 hidden h-0.5 bg-ink/10 md:block" />
        <motion.div style={{ scaleX: scrollYProgress }} className="absolute left-0 right-0 top-7 hidden h-0.5 origin-left bg-orange md:block" />
        {steps.map((s, i) => (
          <BlurFade key={s.t} delay={i * 0.1} className="relative">
            <div className="relative grid size-14 place-items-center rounded-2xl bg-ink text-white shadow-lg"><s.icon className="size-6" /></div>
            <span className="mt-6 block font-mono text-xs text-ink/40">STEP 0{i + 1}</span>
            <h3 className="mt-1 font-display text-2xl font-extrabold uppercase">{s.t}</h3>
            <p className="mt-2 text-sm text-ink/60">{s.d}</p>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
