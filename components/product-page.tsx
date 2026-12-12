"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { company, tel, type Product } from "@/lib/data";
import { Icon } from "./Icons";
import { useStore, waLink, mailLink } from "./store";

type Ctx = { size: string; setSize: (s: string) => void; needSize: boolean; setNeedSize: (b: boolean) => void };
const SizeContext = createContext<Ctx>({ size: "", setSize: () => {}, needSize: false, setNeedSize: () => {} });

export function SizeProvider({ children }: { children: ReactNode }) {
  const [size, setSize] = useState("");
  const [needSize, setNeedSize] = useState(false);
  return <SizeContext.Provider value={{ size, setSize, needSize, setNeedSize }}>{children}</SizeContext.Provider>;
}

export function Gallery({ src, extra = [], name }: { src?: string; extra?: string[]; name: string }) {
  const all = [src, ...extra].filter(Boolean) as string[];
  const [i, setI] = useState(0);
  const cur = all[i] ?? src;
  return (
    <div className="flex flex-col gap-3">
      <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-white p-[clamp(10px,2vw,24px)] ring-1 ring-line-soft">
        {cur ? <img key={cur} src={cur} alt={name} fetchPriority="high" className="anim-msg size-full object-contain mix-blend-multiply" /> : <Icon name="box" size={48} className="text-muted" />}
      </div>
      {all.length > 1 && (
        <div className="flex gap-2.5">
          {all.map((u, k) => (
            <button key={u} type="button" aria-label={`Show image ${k + 1}`} aria-pressed={k === i} onClick={() => setI(k)} className={`grid size-[72px] place-items-center overflow-hidden rounded-xl bg-white p-1 ring-1 transition sm:size-20 ${k === i ? "ring-2 ring-ink" : "ring-line hover:ring-ink"}`}>
              <img src={u} alt="" className="size-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function SizeChooser({ sizes }: { sizes: string[] }) {
  const { size, setSize, needSize, setNeedSize } = useContext(SizeContext);
  if (!sizes.length) return null;
  return (
    <div id="size-chooser" className="flex flex-col gap-2" role="group" aria-label="Select size">
      <span className="text-sm font-semibold">Select size</span>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => (
          <button key={s} type="button" aria-pressed={size === s} onClick={() => { setSize(s); setNeedSize(false); }} className={`rounded-lg border px-3 py-1.5 text-left text-sm transition ${size === s ? "border-ink bg-ink font-semibold text-white" : "border-line bg-white text-ink hover:border-ink"}`}>{s}</button>
        ))}
      </div>
      {needSize && <span className="text-sm font-medium text-accent">Please select a size first.</span>}
    </div>
  );
}

export function QuoteBox({ p }: { p: Product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { size, setNeedSize } = useContext(SizeContext);
  const { add, setPanel } = useStore();
  const sizes = p.sizes ?? [];
  const title = `Insize ${p.code} ${p.name}${size ? ` (${size})` : ""}`;
  const msg = `Hello Al Kufah Hardware, I am interested in ${title}. Please share price and availability.\nhttps://alkufahhardware.com/products/${p.id}/`;
  const setSafe = (n: number) => setQty(Math.max(1, Math.min(9999, Math.round(n) || 1)));
  const need = () => { setNeedSize(true); document.getElementById("size-chooser")?.scrollIntoView({ behavior: "smooth", block: "center" }); };

  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-white p-5 ring-1 ring-line-soft sm:p-6">
      <div className="flex flex-col gap-1">
        <span className="text-[22px] font-bold">Price on request</span>
        <span className="text-sm text-ink-2">Add to your quote list and we confirm price, stock and delivery the same working day.</span>
      </div>
      <SizeChooser sizes={sizes} />
      <div className="flex flex-col gap-2.5">
        <button type="button" onClick={() => { if (sizes.length && !size) return need(); add(p.id, size, qty); setAdded(true); }} className="pill pill-lg fx justify-between bg-accent text-white hover:brightness-110">
          <span className="flex items-center gap-2.5"><Icon name={added ? "check" : "cart"} size={18} />{added ? "Added to quote" : "Add to quote"}</span>
          <span className="pill-dot bg-white text-accent"><Icon name="arrow" size={15} strokeWidth={2.4} /></span>
        </button>
        {added && (
          <button type="button" onClick={() => { window.location.href = "/cart/"; }} className="pill pill-lg pill-dark justify-between">
            <span className="flex items-center gap-2.5"><Icon name="cart" size={18} />View cart</span>
            <span className="pill-dot"><Icon name="chev" size={15} strokeWidth={2.2} /></span>
          </button>
        )}
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={(e) => { if (sizes.length && !size) { e.preventDefault(); need(); } }} className="pill pill-lg pill-outline justify-between">
          <span className="flex items-center gap-2.5"><Icon name="chat" size={18} />Enquire on WhatsApp</span>
          <span className="pill-dot"><Icon name="chev" size={15} strokeWidth={2.2} /></span>
        </a>
        <span className="text-center text-sm text-ink-2">
          Or call <a href={tel(company.phone)} className="font-semibold text-ink underline underline-offset-2">{company.phone}</a> · <a href={mailLink(msg)} className="font-semibold text-ink underline underline-offset-2">email us</a>
        </span>
      </div>
    </div>
  );
}
