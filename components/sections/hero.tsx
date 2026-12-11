"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Clock, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Spotlight } from "@/components/ui/spotlight";
import { GridPattern } from "@/components/ui/grid-pattern";
import { WordRotate } from "@/components/ui/word-rotate";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { waLink } from "@/lib/data";

const orbit = [
  { src: "/img/GEAR-CUTTER.png", cls: "left-[4%] top-[6%] w-44", d: 0 },
  { src: "/img/drill-chucks.png", cls: "right-[0%] top-[18%] w-56", d: 0.15 },
  { src: "/img/CARBIDE_TOOL_BIT-removebg-preview.png", cls: "left-[10%] bottom-[8%] w-48", d: 0.3 },
  { src: "/img/4-jaw-self-centering.png", cls: "right-[8%] bottom-[2%] w-44", d: 0.45 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yTxt = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="noise relative isolate overflow-hidden bg-ink text-white">
      <GridPattern />
      <Spotlight />
      <div className="absolute -right-40 top-1/3 -z-10 size-[36rem] rounded-full bg-navy/60 blur-[120px]" />
      <div className="relative mx-auto grid min-h-[calc(100svh-110px)] max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-[1.15fr_1fr]">
        <motion.div style={{ y: yTxt, opacity: fade }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 backdrop-blur">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-orange opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-orange" /></span>
            Sharjah · Since 20+ years
          </motion.div>
          <h1 className="mt-6 font-display text-[clamp(3rem,8vw,6.8rem)] font-black uppercase leading-[0.88]">
            {"Precision".split("").map((ch, i) => (
              <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 60, rotateX: -80 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.1 + i * 0.04, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>{ch}</motion.span>
            ))}
            <br />
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-white/40">tooling for</motion.span>
            <br />
            <WordRotate className="text-orange" words={["CNC Machines", "Lathe Work", "Gear Cutting", "Drilling", "Fabrication"]} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
            Your one stop for CNC and lathe tools &amp; toolings. Gear cutters, tool bits, drill chucks, reamers and more from Mitsubishi, Kyocera, Mitutoyo and other trusted brands, supplied across the UAE.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }} className="mt-9 flex flex-wrap items-center gap-4">
            <ShimmerButton href={waLink()} target="_blank">Get a same-day quote <ArrowRight className="size-4" /></ShimmerButton>
            <Link href="/products/" className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white hover:text-ink">
              Browse tools <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
          <motion.ul initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.1, delayChildren: 1.1 } } }} className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/60">
            {[[Clock, "Same-day quotes"], [Truck, "Free shipping AED 500+"], [ShieldCheck, "Genuine brands"]].map(([Icon, t]) => {
              const I = Icon as typeof Clock;
              return <motion.li key={t as string} variants={{ h: { opacity: 0, y: 8 }, s: { opacity: 1, y: 0 } }} className="flex items-center gap-2"><I className="size-4 text-orange" />{t as string}</motion.li>;
            })}
          </motion.ul>
        </motion.div>

        <motion.div style={{ y: yImg }} className="relative hidden aspect-square lg:block">
          <div className="absolute inset-[12%] rounded-full border border-dashed border-white/15 animate-spin-slow" />
          <div className="absolute inset-[26%] rounded-full border border-white/10" />
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-[30%] grid place-items-center rounded-full bg-gradient-to-br from-orange to-orange-dark shadow-[0_0_120px_-10px_rgba(235,117,53,0.7)]">
            <div className="text-center">
              <div className="font-display text-6xl font-black leading-none">20+</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/80">years of tooling</div>
            </div>
          </motion.div>
          {orbit.map((o, i) => (
            <motion.div key={o.src} className={`absolute ${o.cls}`} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + o.d, duration: 0.8 }}>
              <motion.img src={o.src} alt="" animate={{ y: [0, i % 2 ? 12 : -12, 0], rotate: [0, i % 2 ? -4 : 4, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
                className="w-full drop-shadow-[0_25px_35px_rgba(0,0,0,0.55)]" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
