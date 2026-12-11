import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { BlurFade } from "@/components/ui/blur-fade";

export function Featured() {
  return (
    <section className="bg-[#f1ebe0] py-24">
      <div className="mx-auto max-w-7xl px-5">
        <BlurFade className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-orange">/ 02 — Featured</p>
            <h2 className="mt-3 font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">Lathe essentials</h2>
          </div>
          <Link href="/products/" className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider">View all tools <ArrowRight className="size-4 transition group-hover:translate-x-1" /></Link>
        </BlurFade>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p, i) => <BlurFade key={p.name} delay={i * 0.08}><ProductCard p={p} /></BlurFade>)}
        </div>
      </div>
    </section>
  );
}
