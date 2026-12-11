import { MessageCircle } from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";
import { categories, type Product, waLink } from "@/lib/data";

export function ProductCard({ p }: { p: Product }) {
  const cat = categories.find((c) => c.slug === p.category)?.name;
  return (
    <TiltCard className="h-full">
      <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white">
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-gradient-to-br from-[#f4efe6] to-white p-8">
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 60%, rgba(235,117,53,0.18), transparent 65%)" }} />
          <img src={p.img} alt={p.name} loading="lazy" className="relative h-full w-full object-contain transition-transform duration-700 [transform:translateZ(40px)] group-hover:scale-110" />
          <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white">{cat}</span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-2xl font-extrabold uppercase leading-tight">{p.name}</h3>
          <p className="mt-1 text-sm text-ink/55">{p.note}</p>
          <a href={waLink(`Hello Al Kufah Hardware, please quote for: ${p.name}`)} target="_blank" rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:border-orange hover:bg-orange hover:text-white">
            <MessageCircle className="size-4" /> Request price
          </a>
        </div>
      </div>
    </TiltCard>
  );
}
