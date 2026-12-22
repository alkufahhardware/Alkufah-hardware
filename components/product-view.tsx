"use client";
import { useEffect, useRef, useState } from "react";
import { brandName, byId, categories, company, products } from "@/lib/data";
import { useStore, waLink } from "./store";

export function ProductView() {
  const { openId, open, add, setPanel } = useStore();
  if (!openId) return null;
  return <Inner key={openId} id={openId} close={() => open(null)} add={add} openCart={() => { open(null); window.location.href = "/cart/"; }} />;
}

function Inner({ id, close, add, openCart }: { id: string; close: () => void; add: (id: string, size?: string, qty?: number) => void; openCart: () => void }) {
  const p = byId(id);
  const [size, setSize] = useState("");
  const [flute, setFlute] = useState("");
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => { btn.current?.focus(); }, []);
  const cat = categories.find((c) => c.id === p.cat)!;
  const related = products.filter((x) => x.cat === p.cat && x.id !== p.id && brandName(x) === brandName(p)).slice(0, 3);
  const allOpts = p.sizeGroups ? p.sizeGroups.filter((g) => !g.onlyFlutes || g.onlyFlutes.includes(flute)).flatMap((g) => g.sizes.map((x) => `${x} · ${g.short}`)) : p.sizes ?? [];
  const bf = p.sizesByFlute;
  const opts = flute && bf ? (p.sizeGroups ? p.sizeGroups.filter((g) => !g.onlyFlutes || g.onlyFlutes.includes(flute)).flatMap((g) => (bf[`${flute}|${g.short}`] ?? bf[flute] ?? g.sizes).map((x) => `${x} · ${g.short}`)) : bf[flute] ?? allOpts) : allOpts;
  const needSize = allOpts.length > 0;
  const sg = p.sizeGroups?.find((g) => size.endsWith(` · ${g.short}`));
  const nf = !!sg?.noFlutes;
  const fopts = sg?.flutes ?? p.flutes;
  const { open } = useStore();
  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-ink/70 sm:p-6" role="dialog" aria-modal="true" aria-label={p.name}>
      <button type="button" aria-label="Close" onClick={close} className="fixed inset-0 -z-10 cursor-default" />
      <div className="mx-auto grid max-w-[1100px] overflow-hidden rounded-xl bg-paper lg:grid-cols-2">
        <div className="bg-[#F3F4F1] p-6 sm:p-10">
          {p.img ? (
            <img src={p.img} alt={`${brandName(p)} ${p.code} ${p.name}`} width={900} height={900} className="mx-auto aspect-square w-full max-w-[520px] object-contain mix-blend-multiply" />
          ) : (
            <div className="grid aspect-square w-full place-items-center bg-chip p-8 text-center">
              <p>Photo for this model is coming. Ask us on WhatsApp and we will send one.</p>
            </div>
          )}
        </div>
        <div className="flex flex-col p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[13.5px] text-muted">{brandName(p)}</p>
            <button ref={btn} type="button" onClick={close} className="-mr-3 -mt-3 h-11 px-5 font-semibold hover:bg-chip">Close</button>
          </div>
          <h2 className="mt-2 text-[28px] font-bold leading-tight tracking-[-0.02em]">{p.name}</h2>
          <p className="mt-2 font-semibold">{brandName(p)} {p.code}</p>
          <p className="mt-5">{p.short}</p>

          {p.features && (
            <ul className="mt-5 list-disc space-y-1.5 pl-5 marker:text-accent">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          )}
          {p.specs && (
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 bg-chip p-4 text-[13.5px]">
              {p.specs.map(([k, v]) => (<div key={k} className="contents"><dt className="text-muted">{k}</dt><dd>{v}</dd></div>))}
            </dl>
          )}

          <div className="mt-8 space-y-4">
            {needSize && (
              <label className="block">
                <span className="text-[13.5px] font-semibold">Size</span>
                <select value={size} onChange={(e) => setSize(e.target.value)} className="mt-1 h-12 w-full bg-chip px-3">
                  <option value="">Choose a size</option>
                  {opts.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
            )}
            {p.flutes && !nf && (
              <label className="block">
                <span className="text-[13.5px] font-semibold">{p.flutesWord ? p.flutesWord[0].toUpperCase() + p.flutesWord.slice(1) : "Flutes"}</span>
                <select value={flute} onChange={(e) => { setFlute(e.target.value); setSize(""); }} className="mt-1 h-12 w-full bg-chip px-3">
                  <option value="">Choose {p.flutesWord ?? "flutes"}</option>
                  {(fopts ?? []).map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </label>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => { add(p.id, [size, nf ? "" : flute].filter(Boolean).join(" · "), qty); setDone(true); }}
                disabled={(needSize && !size) || (!!p.flutes && !nf && !flute)}
                className="h-12 flex-1 rounded-lg bg-accent px-6 font-semibold text-white hover:brightness-110 disabled:bg-chip disabled:text-muted"
              >
                {(needSize && !size) || (p.flutes && !nf && !flute) ? "Choose options to add" : "Add to quote"}
              </button>
            </div>
            {done && (
              <p>Added. <button type="button" onClick={openCart} className="font-semibold underline decoration-accent decoration-2 underline-offset-4">Open your quote list</button></p>
            )}
            <p className="text-[13.5px] text-muted">Price and stock are confirmed by us the same working day. <a className="underline underline-offset-4" href={waLink(`Hello Al Kufah Hardware, price for ${brandName(p)} ${p.code} ${p.name}?`)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a> or call {company.mobile}.</p>
          </div>

          {related.length > 0 && (
            <div className="mt-8">
              <p className="font-semibold">More {brandName(p)} tools</p>
              <ul className="mt-3 grid grid-cols-3 gap-2">
                {related.map((r) => (
                  <li key={r.id}>
                    <button type="button" onClick={() => open(r.id)} className="block w-full bg-white p-2 text-left hover:bg-chip">
                      {r.img && <img src={r.img} alt="" width={160} height={160} className="aspect-square w-full object-contain" />}
                      <span className="mt-1 block text-[13.5px]">{r.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
