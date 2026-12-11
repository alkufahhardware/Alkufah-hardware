"use client";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories, products, waLink } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/utils";

export function Catalog() {
  const params = useSearchParams();
  const [active, setActive] = useState("all");
  const [q, setQ] = useState("");
  useEffect(() => { const c = params.get("c"); if (c) setActive(c); }, [params]);

  const list = useMemo(() => products.filter((p) =>
    (active === "all" || p.category === active) && p.name.toLowerCase().includes(q.toLowerCase())), [active, q]);
  const activeCat = categories.find((c) => c.slug === active);

  const pick = (slug: string) => {
    setActive(slug);
    const url = slug === "all" ? "/products/" : `/products/?c=${slug}`;
    window.history.replaceState(null, "", url);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="sticky top-[68px] z-30 -mx-5 bg-[#fbf8f2]/90 px-5 py-4 backdrop-blur-lg">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {[{ slug: "all", name: "All" }, ...categories].map((c) => (
              <button key={c.slug} onClick={() => pick(c.slug)}
                className={cn("relative shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition", active === c.slug ? "text-white" : "text-ink/60 hover:text-ink")}>
                {active === c.slug && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{c.name}</span>
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2.5 lg:w-72">
            <Search className="size-4 text-ink/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tools…" className="w-full bg-transparent text-sm outline-none" />
          </label>
        </div>
      </div>

      {activeCat && (
        <motion.p key={activeCat.slug} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-ink/60">
          <span className="font-display text-2xl font-extrabold uppercase text-ink">{activeCat.name}</span> · {activeCat.blurb}
        </motion.p>
      )}

      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.name} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}>
              <ProductCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="mt-6 rounded-3xl border border-dashed border-ink/20 bg-white p-12 text-center">
          <h3 className="font-display text-4xl font-black uppercase">{activeCat ? `${activeCat.name}: full range on request` : "No match"}</h3>
          <p className="mx-auto mt-3 max-w-md text-ink/60">We carry this range in multiple sizes and brands. Send the spec and we&apos;ll quote the same day.</p>
          <a href={waLink(`Hello Al Kufah Hardware, I'm looking for ${activeCat?.name ?? q}:`)} target="_blank" rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-orange-dark">
            <MessageCircle className="size-4" /> Ask on WhatsApp
          </a>
        </div>
      )}
    </section>
  );
}
