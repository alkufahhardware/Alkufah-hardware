"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { brandName, company, tel, type Product, type SizeGroup } from "@/lib/data";
import { Icon } from "./Icons";
import { useStore, waLink, mailLink } from "./store";

type Ctx = { size: string; setSize: (s: string) => void; needSize: boolean; setNeedSize: (b: boolean) => void; group: number; setGroup: (n: number) => void; flute: string; setFlute: (s: string) => void };
const SizeContext = createContext<Ctx>({ size: "", setSize: () => {}, needSize: false, setNeedSize: () => {}, group: -1, setGroup: () => {}, flute: "", setFlute: () => {} });

export function SizeProvider({ children }: { children: ReactNode }) {
  const [size, setSize] = useState("");
  const [needSize, setNeedSize] = useState(false);
  const [group, setGroup] = useState(-1);
  const [flute, setFlute] = useState("");
  return <SizeContext.Provider value={{ size, setSize, needSize, setNeedSize, group, setGroup, flute, setFlute }}>{children}</SizeContext.Provider>;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function Gallery({ src, extra = [], name, groups, fluteImgs }: { src?: string; extra?: string[]; name: string; groups?: SizeGroup[]; fluteImgs?: Record<string, string> }) {
  const all = Array.from(new Set([src, ...extra, ...(groups ?? []).map((g) => g.img), ...Object.values(fluteImgs ?? {})].filter(Boolean))) as string[];
  const { group, flute } = useContext(SizeContext);
  const [i, setI] = useState(0);
  const [z, setZ] = useState(1);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const box = useRef<HTMLDivElement>(null);
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const start = useRef<{ x: number; y: number; ox: number; oy: number; d: number; z: number } | null>(null);
  const n = all.length;
  const multi = n > 1 && !groups?.some((g) => g.img);
  const cur = all[i] ?? src;

  const limit = (zz: number) => {
    const r = box.current?.getBoundingClientRect();
    return { mx: ((r?.width ?? 0) * (zz - 1)) / 2, my: ((r?.height ?? 0) * (zz - 1)) / 2 };
  };
  const apply = (zz: number, o = off) => {
    const nz = clamp(zz, 1, 4);
    const { mx, my } = limit(nz);
    setZ(nz);
    setOff(nz === 1 ? { x: 0, y: 0 } : { x: clamp(o.x, -mx, mx), y: clamp(o.y, -my, my) });
  };
  const show = (k: number) => { setI((k + n) % n); setZ(1); setOff({ x: 0, y: 0 }); };
  useEffect(() => {
    const g = group >= 0 ? groups?.[group] : undefined;
    const im = g?.img ?? (g?.flutes?.[0] ? fluteImgs?.[g.flutes[0]] : undefined);
    const k = im ? all.indexOf(im) : -1;
    if (k >= 0) { setI(k); setZ(1); setOff({ x: 0, y: 0 }); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group]);
  useEffect(() => {
    const g = group >= 0 ? groups?.[group] : undefined;
    const gim = g?.img ?? (g?.flutes?.[0] ? fluteImgs?.[g.flutes[0]] : undefined);
    const im = (flute ? fluteImgs?.[flute] : undefined) ?? (flute === "" || flute === undefined || fluteImgs?.[flute] === undefined ? g?.img : undefined);
    const k = im ? all.indexOf(im) : -1;
    if (k >= 0) { setI(k); setZ(1); setOff({ x: 0, y: 0 }); }
    void gim;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flute]);

  const dist = () => { const v = [...ptrs.current.values()]; return v.length > 1 ? Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y) : 0; };
  const down = (e: React.PointerEvent) => {
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    start.current = { x: e.clientX, y: e.clientY, ox: off.x, oy: off.y, d: dist(), z };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    if (!ptrs.current.has(e.pointerId) || !start.current) return;
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.current.size > 1 && start.current.d) { apply(start.current.z * (dist() / start.current.d)); return; }
    if (z > 1) apply(z, { x: start.current.ox + (e.clientX - start.current.x), y: start.current.oy + (e.clientY - start.current.y) });
  };
  const up = (e: React.PointerEvent) => {
    const s0 = start.current;
    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size === 0) start.current = null;
    if (!s0 || ptrs.current.size > 0) return;
    const dx = e.clientX - s0.x, dy = e.clientY - s0.y;
    if (z === 1 && multi && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) show(i + (dx < 0 ? 1 : -1));
  };
  const nav = "absolute top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-ink shadow ring-1 ring-line transition hover:bg-white sm:grid";
  const ctl = "grid size-9 place-items-center rounded-full bg-white/95 text-lg font-semibold leading-none text-ink shadow ring-1 ring-line transition hover:bg-white disabled:opacity-40";
  const stop = { onPointerDown: (e: React.PointerEvent) => e.stopPropagation(), onPointerUp: (e: React.PointerEvent) => e.stopPropagation() };
  return (
    <div className="flex flex-col gap-3">
      <div ref={box} className="relative aspect-square overflow-hidden rounded-2xl bg-white ring-1 ring-line-soft select-none" style={{ touchAction: z > 1 ? "none" : "pan-y", cursor: z > 1 ? "grab" : "default" }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={() => apply(z > 1 ? 1 : 2.5)}
        onWheel={(e) => { if (e.ctrlKey || z > 1) { e.preventDefault(); apply(z - e.deltaY * 0.004); } }}>
        {cur ? <img key={cur} src={cur} alt={name} draggable={false} fetchPriority="high" className="absolute inset-0 size-full object-contain p-[clamp(14px,3vw,36px)] mix-blend-multiply" style={{ transform: `translate(${off.x}px, ${off.y}px) scale(${z})`, transition: start.current ? "none" : "transform .2s ease" }} /> : <Icon name="box" size={48} className="text-muted" />}
        {multi && z === 1 && (
          <>
            <button type="button" aria-label="Previous image" className={`${nav} left-3`} {...stop} onClick={() => show(i - 1)}>‹</button>
            <button type="button" aria-label="Next image" className={`${nav} right-3`} {...stop} onClick={() => show(i + 1)}>›</button>
            <span className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 sm:hidden">{all.map((u, k) => <span key={u} className={`size-1.5 rounded-full ${k === i ? "bg-ink" : "bg-ink/25"}`} />)}</span>
          </>
        )}
        {cur && (
          <div className="absolute bottom-3 right-3 flex gap-1.5" {...stop}>
            {z > 1 && <button type="button" aria-label="Reset zoom" className={`${ctl} w-auto px-3 text-xs`} onClick={() => apply(1)}>Reset</button>}
            <button type="button" aria-label="Zoom out" className={ctl} disabled={z <= 1} onClick={() => apply(z - 0.75)}>−</button>
            <button type="button" aria-label="Zoom in" className={ctl} disabled={z >= 4} onClick={() => apply(z + 0.75)}>+</button>
          </div>
        )}
      </div>
      {multi && (
        <div className="flex gap-2.5 overflow-x-auto">
          {all.map((u, k) => (
            <button key={u} type="button" aria-label={`Show image ${k + 1}`} aria-pressed={k === i} onClick={() => show(k)} className={`relative size-[72px] shrink-0 overflow-hidden rounded-xl bg-white ring-1 transition sm:size-20 ${k === i ? "ring-2 ring-ink" : "ring-line hover:ring-ink"}`}>
              <img src={u} alt="" className="absolute inset-0 size-full object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function SizeChooser({ sizes: allSizes, flutes, fword, byFlute }: { sizes: string[]; flutes?: string[]; fword?: string; byFlute?: Record<string, string[]> }) {
  const { size, setSize, needSize, setNeedSize, flute } = useContext(SizeContext);
  const sizes = (flute && byFlute?.[flute]) || allSizes;
  useEffect(() => { if (size && !sizes.includes(size)) setSize(""); }, [sizes, size, setSize]);
  if (!allSizes.length) return null;
  return (
    <div className="flex flex-col gap-4">
    {flutes && <FluteChooser flutes={flutes} step="1" word={fword} />}
    <div id="size-chooser" className="flex flex-col gap-2" role="group" aria-label="Select size">
      <span className="text-sm font-semibold">{flutes ? "2. " : ""}Select size</span>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => (
          <button key={s} type="button" aria-pressed={size === s} onClick={() => { setSize(s); setNeedSize(false); }} className={`rounded-lg border px-3 py-1.5 text-left text-sm transition ${size === s ? "border-ink bg-ink font-semibold text-white" : "border-line bg-white text-ink hover:border-ink"}`}>{s}</button>
        ))}
      </div>
      {needSize && !size && <span className="text-sm font-medium text-accent">Please select a size first.</span>}
    </div>
    </div>
  );
}

function FluteChooser({ flutes, step, word = "flutes" }: { flutes: string[]; step?: string; word?: string }) {
  const { flute, setFlute, needSize, setNeedSize } = useContext(SizeContext);
  return (
    <div id="flute-chooser" className="flex flex-col gap-2" role="group" aria-label={`Select ${word}`}>
      <span className="text-sm font-semibold">{step ? `${step}. ` : ""}Select {word}</span>
      <div className="flex flex-wrap gap-2">
        {flutes.map((f) => (
          <button key={f} type="button" aria-pressed={flute === f} onClick={() => { setFlute(f); setNeedSize(false); }} className={`rounded-lg border px-3 py-1.5 text-sm transition ${flute === f ? "border-ink bg-ink font-semibold text-white" : "border-line bg-white text-ink hover:border-ink"}`}>{f}</button>
        ))}
      </div>
      {needSize && !flute && <span className="text-sm font-medium text-accent">Please select the {word}.</span>}
    </div>
  );
}

export function ThreadSizeChooser({ groups, word = "thread type", flutes, fword, ffirst, byFlute }: { groups: SizeGroup[]; word?: string; flutes?: string[]; fword?: string; ffirst?: boolean; byFlute?: Record<string, string[]> }) {
  const { size, setSize, needSize, setNeedSize, group, setGroup, flute, setFlute } = useContext(SizeContext);
  const g0 = group >= 0 ? groups[group] : null;
  const fs = g0 && flute ? (byFlute?.[`${flute}|${g0.short}`] ?? byFlute?.[flute]) : undefined;
  const g = g0 && fs ? { ...g0, sizes: fs } : g0;
  const noF = !!g0?.noFlutes;
  const hid = (x: SizeGroup) => !!x.onlyFlutes && !(flute && x.onlyFlutes.includes(flute));
  const gf = g0?.flutes ?? flutes;
  useEffect(() => { if (g0 && hid(g0)) { setGroup(-1); setSize(""); } }, [flute]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (size && g && !g.sizes.some((x) => `${x} · ${g.short}` === size)) setSize(""); }, [g, size, setSize]);
  return (
    <div id="size-chooser" className="flex flex-col gap-4" role="group" aria-label={`Select ${word} and size`}>
      {flutes && ffirst && <FluteChooser flutes={flutes} step="1" word={fword} />}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold">{flutes && ffirst ? "2" : "1"}. Select {word}</span>
        <div className="flex flex-wrap gap-2">
          {groups.map((x, k) => hid(x) ? null : (
            <button key={x.label} type="button" aria-pressed={group === k} onClick={() => { setGroup(k); setSize(""); if (!ffirst) setFlute(""); setNeedSize(false); }} className={`rounded-lg border px-3 py-1.5 text-left text-sm transition ${group === k ? "border-accent bg-accent font-semibold text-white" : "border-line bg-white text-ink hover:border-accent hover:text-accent"}`}>{x.label}</button>
          ))}
        </div>
      </div>
      {flutes && !ffirst && !noF && <FluteChooser flutes={gf!} step="2" word={fword} />}
      <div className="flex flex-col gap-2" aria-live="polite">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm font-semibold">{flutes && !noF ? "3" : "2"}. Select size{g ? `, ${g.label}` : ""}</span>
          {g && <span className="shrink-0 text-[13px] text-muted">{g.sizes.length} sizes</span>}
        </div>
        {g ? (
          <>
            {g.note && <p className="text-[13px] leading-snug text-muted">{g.note}</p>}
            <div className="flex max-h-60 flex-wrap gap-2 overflow-y-auto rounded-xl bg-chip p-2.5">
              {g.sizes.map((s) => {
                const v = `${s} · ${g.short}`;
                return <button key={s} type="button" aria-pressed={size === v} onClick={() => { setSize(v); setNeedSize(false); }} className={`rounded-lg border px-3 py-1.5 text-sm transition ${size === v ? "border-ink bg-ink font-semibold text-white" : "border-line bg-white text-ink hover:border-ink"}`}>{s}</button>;
              })}
            </div>
          </>
        ) : <p className="rounded-xl bg-chip px-3.5 py-3 text-sm text-muted">Pick a {word} above to see its sizes.</p>}
      </div>
      {size && <p className="text-sm text-ink-2">Selected: <strong className="font-semibold text-ink">{size}{flute && !noF ? ` · ${flute}` : ""}</strong></p>}
      {needSize && <span className="text-sm font-medium text-accent">Please select a {word} and a size first.</span>}
    </div>
  );
}

export function QuoteBox({ p }: { p: Product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { size: size0, flute: flute0, group: grp, setNeedSize } = useContext(SizeContext);
  const nf = !!(p.sizeGroups && grp >= 0 && p.sizeGroups[grp]?.noFlutes);
  const flute = nf ? "" : flute0;
  const { add, setPanel } = useStore();
  const size = [size0, flute].filter(Boolean).join(" · ");
  const groups = p.sizeGroups;
  const sizes = groups ? groups.flatMap((g) => g.sizes.map((x) => `${x} · ${g.short}`)) : p.sizes ?? [];
  const missing = (sizes.length > 0 && !size0) || (!!p.flutes && !nf && !flute);
  const title = `${brandName(p)} ${p.code} ${p.name}`.replace(/\s+/g, " ") + (size ? ` (${size})` : "");
  const msg = `Hello Al Kufah Hardware, I am interested in ${title}. Please share price and availability.\nhttps://alkufahhardware.com/products/${p.id}/`;
  const setSafe = (n: number) => setQty(Math.max(1, Math.min(9999, Math.round(n) || 1)));
  const need = () => { setNeedSize(true); document.getElementById("size-chooser")?.scrollIntoView({ behavior: "smooth", block: "center" }); };

  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-white p-5 ring-1 ring-line-soft sm:p-6">
      <div className="flex flex-col gap-1">
        <span className="text-[22px] font-bold">Price on request</span>
        <span className="text-sm text-ink-2">Add to your quote list and we confirm price, stock and delivery the same working day.</span>
      </div>
      {groups ? <ThreadSizeChooser groups={groups} word={p.groupWord} flutes={p.flutes} fword={p.flutesWord} ffirst={p.flutesFirst} byFlute={p.sizesByFlute} /> : <SizeChooser sizes={sizes} flutes={p.flutes} fword={p.flutesWord} byFlute={p.sizesByFlute} />}
      <div className="flex flex-col gap-2.5">
        <button type="button" onClick={() => { if (missing) return need(); add(p.id, size, qty); setAdded(true); }} className="pill pill-lg fx justify-between bg-accent text-white hover:brightness-110">
          <span className="flex items-center gap-2.5"><Icon name={added ? "check" : "cart"} size={18} />{added ? "Added to quote" : "Add to quote"}</span>
          <span className="pill-dot bg-white text-accent"><Icon name="arrow" size={15} strokeWidth={2.4} /></span>
        </button>
        {added && (
          <button type="button" onClick={() => { window.location.href = "/cart/"; }} className="pill pill-lg pill-dark justify-between">
            <span className="flex items-center gap-2.5"><Icon name="cart" size={18} />View cart</span>
            <span className="pill-dot"><Icon name="chev" size={15} strokeWidth={2.2} /></span>
          </button>
        )}
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={(e) => { if (missing) { e.preventDefault(); need(); } }} className="pill pill-lg pill-outline justify-between">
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
