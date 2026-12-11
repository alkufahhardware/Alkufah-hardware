import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";

const spans = ["md:col-span-2 md:row-span-2", "", "", "md:col-span-2", "", "", "md:col-span-2"];

export function Categories() {
  const withImg = categories.filter((c) => c.img);
  const rest = categories.filter((c) => !c.img);
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <BlurFade className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-orange">/ 01 — Catalogue</p>
          <h2 className="mt-3 font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">Shop by<br />category</h2>
        </div>
        <p className="max-w-md text-ink/60">From single tool bits to full gear-cutter ranges: pick a category, or send us your drawing and we&apos;ll match the right tooling.</p>
      </BlurFade>

      <div className="mt-12 grid auto-rows-[220px] gap-4 md:grid-cols-4">
        {withImg.map((c, i) => (
          <BlurFade key={c.slug} delay={i * 0.06} className={cn(spans[i])}>
            <SpotlightCard className="h-full border border-ink/10 bg-white transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(10,31,43,0.35)]">
              <Link href={`/products/?c=${c.slug}`} className="flex h-full flex-col justify-between p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[11px] text-ink/40">{String(i + 1).padStart(2, "0")} · {c.count} items</span>
                    <h3 className={cn("mt-1 font-display font-extrabold uppercase leading-none", i === 0 ? "text-5xl" : "text-3xl")}>{c.name}</h3>
                    {i === 0 && <p className="mt-3 max-w-xs text-sm text-ink/60">{c.blurb}</p>}
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white transition duration-300 group-hover:rotate-45 group-hover:bg-orange"><ArrowUpRight className="size-5" /></span>
                </div>
                <img src={c.img} alt={c.name} loading="lazy"
                  className={cn("ml-auto object-contain drop-shadow-xl transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3", i === 0 ? "max-h-[110px] md:max-h-[260px]" : "max-h-[110px]")} />
              </Link>
            </SpotlightCard>
          </BlurFade>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {rest.map((c, i) => (
          <BlurFade key={c.slug} delay={i * 0.05}>
            <Link href={`/products/?c=${c.slug}`} className="group flex items-center justify-between rounded-2xl bg-ink px-5 py-5 text-white transition hover:bg-orange">
              <span className="font-display text-xl font-extrabold uppercase">{c.name}</span>
              <ArrowUpRight className="size-5 transition group-hover:rotate-45" />
            </Link>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
