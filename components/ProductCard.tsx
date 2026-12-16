"use client";
import type { CSSProperties } from "react";
import { brandName, brandVars, products, thumb } from "@/lib/data";
import { Icon } from "./Icons";
import { useStore } from "./store";

type P = (typeof products)[number];

export function ProductCard({ p }: { p: P }) {
  const { open, add } = useStore();
  const needSize = !!p.sizes && p.sizes.length > 0;
  return (
    <article style={brandVars(p) as CSSProperties} className="group relative flex w-full min-w-0 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(21,23,26,.35)]">
      <button type="button" onClick={() => open(p.id)} aria-label={`View ${p.name}`} className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F3F4F1]">
        {p.img && <img src={thumb(p)} alt={`${brandName(p)} ${p.code} ${p.name}`} width={800} height={600} loading="lazy" className="absolute inset-0 size-full object-contain p-2 mix-blend-multiply transition duration-500 group-hover:scale-[1.04]" />}
      </button>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted"><span className="text-accent">{brandName(p)}</span>{p.code ? ` · ${p.code}` : ""}</p>
        <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.01em]">
          <button type="button" onClick={() => open(p.id)} className="text-left hover:text-accent">{p.name}</button>
        </h3>
        <p className="mb-3 mt-0.5 text-[14px] text-muted">Price on request</p>
        <button
          type="button"
          onClick={() => (needSize ? open(p.id) : add(p.id, "", 1))}
          className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-ink px-4 text-[14.5px] font-semibold text-white transition hover:bg-accent active:scale-[.98]"
        >
          <Icon name="plus" size={16} strokeWidth={2.2} />
          {needSize ? "Choose size" : "Add to quote"}
        </button>
      </div>
    </article>
  );
}
