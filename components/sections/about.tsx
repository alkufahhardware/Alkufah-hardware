"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { BlurFade } from "@/components/ui/blur-fade";
import { industries } from "@/lib/data";

const stats = [
  { v: 20, s: "+", l: "Years in tooling" },
  { v: 12, s: "", l: "Product categories" },
  { v: 15, s: "+", l: "Brands stocked" },
  { v: 500, s: "", l: "AED for free shipping" },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-35%"]);

  return (
    <section id="about" ref={ref} className="noise relative scroll-mt-24 overflow-hidden bg-navy py-24 text-white">
      <motion.div style={{ x }} aria-hidden className="pointer-events-none absolute top-6 whitespace-nowrap font-display text-[16vw] font-black uppercase leading-none text-white/[0.05]">
        CNC · Lathe · Gear · Drill · Ream ·
      </motion.div>
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid gap-14 lg:grid-cols-2">
          <BlurFade>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-orange">/ 03 — About us</p>
            <h2 className="mt-3 font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">Two decades<br />of cutting edge</h2>
          </BlurFade>
          <BlurFade delay={0.1} className="space-y-5 text-lg leading-relaxed text-white/70">
            <p>Al Kufah Hardware Trdg. LLC has spent 20 years in engineering and precision industrial machinery tools, from CNC machine parts to the essential tools every workshop runs on.</p>
            <p>From our shop in Sharjah&apos;s Industrial Area 2 we supply manufacturers, aerospace suppliers, fabricators and construction firms across the UAE, with honest advice and fast quotes.</p>
          </BlurFade>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="bg-navy p-8">
              <div className="font-display text-6xl font-black text-orange md:text-7xl"><NumberTicker value={s.v} suffix={s.s} /></div>
              <div className="mt-2 font-mono text-xs uppercase tracking-wider text-white/55">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">Industries we serve</p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {industries.map((ind, i) => (
              <BlurFade key={ind.name} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-500 hover:-translate-y-1 hover:border-orange/60 hover:bg-white/[0.07]">
                  <span className="font-mono text-xs text-orange">0{i + 1}</span>
                  <h3 className="mt-6 font-display text-3xl font-extrabold uppercase">{ind.name}</h3>
                  <p className="mt-2 text-sm text-white/60">{ind.text}</p>
                  <div className="mt-6 h-0.5 w-10 bg-orange transition-all duration-500 group-hover:w-full" />
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
