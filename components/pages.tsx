"use client";
import { SendButton } from "./send-button";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { thumb, brandInfo, brandName, brandVars, byId, categories, company, products, tel, waTo, type BrandId } from "@/lib/data";
import { Icon } from "./Icons";
import { ProductCard } from "./ProductCard";
import { Faq } from "./sections";
import { mailLink, useStore, waLink } from "./store";

export function PageTop({ title, text, crumb }: { title: string; text: string; crumb: string }) {
  return (
    <section className="home-canvas pb-6 pt-8 sm:pt-12">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-4 text-[13.5px] text-muted"><a href="/" className="hover:text-ink">Home</a> <span aria-hidden="true">/</span> <span className="text-ink-2">{crumb}</span></nav>
        <h1 className="text-[clamp(30px,4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">{title}</h1>
        <p className="mt-3 max-w-[620px] text-[16.5px] leading-relaxed text-muted">{text}</p>
      </div>
    </section>
  );
}

const BRANDS: { id: BrandId; name: string }[] = [{ id: "insize", name: "Insize" }, { id: "mitutoyo", name: "Mitutoyo" }, { id: "volkel", name: "Volkel" }, { id: "edgehoge", name: "Edge Hoge" }];
type Sort = "featured" | "name" | "code" | "brand";

function Check({ label, count, checked, onChange }: { label: string; count: number; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center gap-3 text-[15px] text-ink-2 hover:text-ink">
      <input type="checkbox" autoComplete="off" checked={checked} onChange={onChange} className="size-[18px] shrink-0 cursor-pointer rounded border-line accent-[#14506b]" />
      <span className="flex-1">{label}</span>
      <span className="text-[13px] tabular-nums text-muted">{count}</span>
    </label>
  );
}

const EH_GROUPS: { name: string; ids: string[] }[] = [
  { name: "Threading", ids: ["threading-tools"] },
  { name: "CNC and Lathe tools", ids: ["end-mills", "tool-bits", "reamers", "drilling-tools", "lathe-chucks"] },
];

export function ProductsPage({ brand }: { brand?: BrandId } = {}) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<BrandId[]>(brand ? [brand] : []);
  const [cats, setCats] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("featured");
  const [showAllCats, setShowAllCats] = useState(false);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const ok = ["insize", "mitutoyo", "volkel", "edgehoge"];
    const b = (sp.get("brand") ?? "").split(",").filter((x) => ok.includes(x)) as BrandId[];
    if (!brand && b.length) setSel(b);
    const g = sp.get("group");
    if (g === "threading") setCats(["threading-tools"]);
    if (g === "cnc") setCats(["end-mills", "tool-bits", "reamers", "drilling-tools", "lathe-chucks"]);
    if (g === "measuring") setCats(categories.filter((x) => !["threading-tools","end-mills","tool-bits","reamers","drilling-tools","lathe-chucks"].includes(x.id)).map((x) => x.id));
    const c = (sp.get("c") ?? "").split(",").filter((x) => categories.some((k) => k.id === x));
    if (c.length) setCats(c);
    const qq = sp.get("q"); if (qq) setQ(qq);
    const so = sp.get("sort"); if (so === "name" || so === "code" || so === "brand") setSort(so);
    setReady(true);
  }, []);
  // keep the filters in the address, so Back from a product page returns to the same filtered list
  useEffect(() => {
    if (!ready) return;
    const sp = new URLSearchParams();
    if (!brand && sel.length) sp.set("brand", sel.join(","));
    if (cats.length) sp.set("c", cats.join(","));
    if (q.trim()) sp.set("q", q.trim());
    if (sort !== "featured") sp.set("sort", sort);
    const qs = sp.toString();
    const url = window.location.pathname + (qs ? `?${qs}` : "");
    if (url !== window.location.pathname + window.location.search) window.history.replaceState(window.history.state, "", url);
  }, [ready, sel, cats, q, sort, brand]);
  const bid = (p: (typeof products)[number]) => (p.brand ?? "insize") as BrandId;
  const t = q.trim().toLowerCase();
  const textHit = (p: (typeof products)[number]) => !t || `${brandName(p)} ${p.name} ${p.code} ${p.short} ${(p.tags ?? []).join(" ")}`.toLowerCase().includes(t);
  const list = useMemo(() => {
    const r = products.filter((p) => textHit(p) && (!sel.length || sel.includes(bid(p))) && (!cats.length || cats.includes(p.cat)));
    if (sort === "name") return [...r].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "code") return [...r].sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
    if (sort === "brand") return [...r].sort((a, b) => brandName(a).localeCompare(brandName(b)));
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, sel, cats, sort]);
  const brandCount = (id: BrandId) => products.filter((p) => bid(p) === id && textHit(p) && (!cats.length || cats.includes(p.cat))).length;
  const catCount = (id: string) => products.filter((p) => p.cat === id && textHit(p) && (!sel.length || sel.includes(bid(p)))).length;
  const toggle = <T,>(v: T, arr: T[], set: (x: T[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const usedCats = categories.filter((c) => products.some((p) => p.cat === c.id && (!brand || bid(p) === brand)));
  const shownCats = showAllCats ? usedCats : usedCats.slice(0, 8);
  const active = (brand ? 0 : sel.length) + cats.length;
  const clearAll = () => { setSel(brand ? [brand] : []); setCats([]); setQ(""); };
  const info = brand ? brandInfo[brand] : null;
  const brandCats = brand ? categories.filter((c) => products.some((p) => bid(p) === brand && p.cat === c.id)) : [];

  const filters = (
    <div className="flex flex-col">
      {!brand && (
        <div className="mb-5 border-b border-line-soft pb-5">
          <h2 className="mb-2 text-[17px] font-semibold">Brand</h2>
          {BRANDS.map((b) => <Check key={b.id} label={b.name} count={brandCount(b.id)} checked={sel.includes(b.id)} onChange={() => toggle(b.id, sel, setSel)} />)}
        </div>
      )}
      <div>
        <h2 className="mb-2 text-[17px] font-semibold">Category</h2>
        {brand === "edgehoge"
          ? EH_GROUPS.map((g) => <Check key={g.name} label={g.name} count={g.ids.reduce((n, id) => n + catCount(id), 0)} checked={g.ids.every((id) => cats.includes(id))} onChange={() => setCats(g.ids.every((id) => cats.includes(id)) ? cats.filter((x) => !g.ids.includes(x)) : Array.from(new Set([...cats, ...g.ids])))} />)
          : shownCats.map((c) => <Check key={c.id} label={c.name} count={catCount(c.id)} checked={cats.includes(c.id)} onChange={() => toggle(c.id, cats, setCats)} />)}
        {brand !== "edgehoge" && usedCats.length > 8 && (
          <button type="button" onClick={() => setShowAllCats((v) => !v)} className="mt-2 text-left text-[14.5px] font-semibold text-accent hover:underline">{showAllCats ? "Show less" : "Show all"}</button>
        )}
      </div>
      {active > 0 && <button type="button" onClick={clearAll} className="mt-5 h-10 rounded-lg border border-line text-[14px] font-semibold hover:bg-chip">Clear filters ({active})</button>}
    </div>
  );

  return (
    <main style={brand ? (brandVars({ brand }) as CSSProperties) : undefined}>
      {info ? (
        <section className="relative overflow-hidden border-b border-line-soft bg-white pb-10 pt-6 sm:pt-8">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-accent" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-[0.18em] right-[0.03em] select-none whitespace-nowrap text-[clamp(52px,12vw,190px)] font-extrabold leading-none tracking-[-0.06em] text-accent/[0.07]">{info.name}</span>
          <div className="wrap relative">
            <nav aria-label="Breadcrumb" className="mb-6 text-[13.5px] text-muted"><a href="/" className="hover:text-ink">Home</a> <span aria-hidden="true">/</span> <a href="/brands/" className="hover:text-ink">Brands</a> <span aria-hidden="true">/</span> <span className="text-ink-2">{info.name}</span></nav>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[640px]">
                <span className={`mb-5 grid h-16 place-items-center rounded-xl bg-white ring-1 ring-line-soft ${info.name === "Edge Hoge" ? "w-fit overflow-hidden" : "w-48 p-3"}`}><img src={info.logo} alt={info.name} className={info.name === "Edge Hoge" ? "h-16 w-auto max-w-none" : "max-h-full max-w-full object-contain"} /></span>
                <p className="eyebrow mb-2 text-accent">{info.origin}</p>
                <h1 className="text-[clamp(30px,4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">{info.name} products</h1>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{info.text}</p>
              </div>
            </div>
            <ul className="mt-7 flex flex-wrap gap-2">
              {brand === "edgehoge" && EH_GROUPS.map((g) => {
                const on = g.ids.every((id) => cats.includes(id));
                return <li key={g.name}><button type="button" onClick={() => setCats(on ? [] : g.ids)} className={`h-9 rounded-full px-3.5 text-[14px] font-semibold transition ${on ? "bg-accent text-white" : "bg-accent-soft text-accent hover:brightness-95"}`}>{g.name}</button></li>;
              })}
              {brand !== "edgehoge" && brandCats.length > 1 && brandCats.map((c) => (
                <li key={c.id}><button type="button" onClick={() => setCats(cats.includes(c.id) ? cats.filter((x) => x !== c.id) : [c.id])} className={`h-9 rounded-full px-3.5 text-[14px] font-semibold transition ${cats.includes(c.id) ? "bg-accent text-white" : "bg-accent-soft text-accent hover:brightness-95"}`}>{c.name}</button></li>
              ))}
              {brand === "volkel" && [["volkel-hand-taps", "Hand taps"], ["volkel-machine-taps", "Machine taps"], ["volkel-dies", "Dies"], ["volkel-tap-handles", "Tap handles"], ["volkel-die-handles", "Die handles"], ["volkel-tap-die-sets", "Tap & die sets"]].map(([id, label]) => (
                <li key={id}><a href={`/products/${id}/`} className="inline-flex h-9 items-center rounded-full bg-white px-3.5 text-[14px] font-semibold text-ink ring-1 ring-line transition hover:bg-accent hover:text-white hover:ring-accent">{label}</a></li>
              ))}
            </ul>
          </div>
        </section>
      ) : (
      <section className="border-b border-line-soft bg-white pb-8 pt-6 sm:pt-8">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-4 text-[13.5px] text-muted"><a href="/" className="hover:text-ink">Home</a> <span aria-hidden="true">/</span> <span className="text-ink-2">All Products</span></nav>
          <p className="eyebrow mb-2 text-accent">Catalog</p>
          <h1 className="text-[clamp(30px,4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">All Products</h1>
          <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-muted">Every measuring tool we list. Filter by brand or category, or search for a model number.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {BRANDS.map((b) => (
              <a key={b.id} href={`/brands/${b.id}/`} className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-4 ring-1 ring-line-soft transition hover:ring-ink/30"><img src={brandInfo[b.id].logo} alt="" className="h-6 w-auto" /><span className="text-[14px] font-semibold">{b.name} page</span></a>
            ))}
          </div>
        </div>
      </section>
      )}
      <section className="home-canvas pb-16 pt-8 sm:pb-24">
        <div className="wrap grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
          <aside className="hidden self-start rounded-2xl bg-white p-5 ring-1 ring-line-soft lg:sticky lg:top-[100px] lg:block">{filters}</aside>
          <div className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center gap-3 border-b border-line-soft pb-5">
              <label className="relative block min-w-0 flex-1 basis-[240px]">
                <span className="sr-only">Search in this collection</span>
                <Icon name="search" size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search in this collection" className="h-11 w-full rounded-lg border border-line bg-white pl-10 pr-3 text-[15px] outline-none focus:border-ink" />
              </label>
              <button type="button" onClick={() => setOpen(true)} className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-white px-4 text-[14.5px] font-semibold lg:hidden">Filters{active ? ` (${active})` : ""}</button>
              <label className="flex items-center gap-2 text-[14px] text-muted">
                Sort
                <select autoComplete="off" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-11 rounded-lg border border-line bg-white px-3 text-[14.5px] text-ink outline-none focus:border-ink">
                  <option value="featured">Featured</option>
                  <option value="name">Name A to Z</option>
                  <option value="code">Model number</option>
                  <option value="brand">Brand</option>
                </select>
              </label>
            </div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[14px] text-muted">
              <span>{list.length} product{list.length === 1 ? "" : "s"}</span>
              {(!brand || brand === "insize") && <a href="/find-your-tool/" className="font-semibold text-accent underline-offset-4 hover:underline">Not sure? Find your tool</a>}
            </div>
            {list.length === 0 ? (
              <p className="rounded-2xl bg-white p-8 text-center text-ink-2 ring-1 ring-line-soft">Nothing matches. <button type="button" onClick={clearAll} className="font-semibold text-accent hover:underline">Clear filters</button> or <a className="font-semibold text-accent hover:underline" href={waLink(`Hello Al Kufah Hardware, do you have: ${q}`)} target="_blank" rel="noopener noreferrer">ask us on WhatsApp</a>.</p>
            ) : (
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
                {list.map((p) => (<li key={p.id} className="flex"><div className="flex w-full"><ProductCard p={p} /></div></li>))}
              </ul>
            )}
          </div>
        </div>
      </section>
      {open && (
        <div className="fixed inset-0 z-[200] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" aria-label="Close filters" onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/50" />
          <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-[340px] flex-col bg-white">
            <div className="flex items-center justify-between border-b border-line-soft px-5 py-4">
              <span className="text-[17px] font-semibold">Filters</span>
              <button type="button" onClick={() => setOpen(false)} className="h-10 px-2 font-semibold">Close</button>
            </div>
            <div className="flex-1 overflow-auto p-5">{filters}</div>
            <div className="border-t border-line-soft p-4"><button type="button" onClick={() => setOpen(false)} className="h-12 w-full rounded-lg bg-ink font-semibold text-white">Show {list.length} products</button></div>
          </div>
        </div>
      )}
    </main>
  );
}

const supply = [
  ["CNC machining tools", "Turning and milling inserts, end mills, tool holders, boring bars, drills, threading, grooving and parting tools.", "Turning, milling, drilling and metal removal"],
  ["Carbide inserts", "Turning, milling, threading, grooving, parting, finishing and roughing inserts, chosen to suit the material and cut.", "Steel, stainless, cast iron and aluminium"],
  ["Precision measuring instruments", "Calipers, micrometers, dial and digital indicators, height and bore gauges, thread and radius gauges, rulers and tapes.", "Inspection, quality control and workshop measuring"],
  ["Abrasives and cutting accessories", "Flap discs, grinding and cutting wheels, abrasive discs and belts, mounted points and polishing accessories.", "Grinding, weld removal, deburring and finishing"],
  ["Hand tools and industrial hardware", "Spanners, screwdrivers, pliers, Allen keys, hammers, fasteners, power tool accessories and maintenance tools.", "Workshop, installation and maintenance"],
  ["Precision tools and workshop equipment", "Tool setting, workpiece positioning, alignment and inspection products for machinists and technicians.", "Machining setup and component inspection"],
];
const industries = [
  ["Manufacturing and production", "Machining tools, measuring instruments and cutting accessories."],
  ["CNC machining and metalworking", "Tooling for turning, milling, drilling and boring."],
  ["Engineering workshops", "Precision instruments, hand tools and cutting tools."],
  ["Fabrication", "Grinding, cutting, deburring, polishing and surface preparation."],
  ["Automotive and mechanical workshops", "Hardware, measuring tools and maintenance products."],
  ["Construction and infrastructure", "Selected hardware and workshop tools for site work."],
  ["Industrial maintenance and repair", "Tools, abrasives and instruments for repair teams."],
  ["Trading and supply companies", "Sourcing and supply for resellers and other suppliers."],
];
const approach = [
  ["Understand the requirement", "The product, application, dimensions, specification and quantity."],
  ["Identify the right product", "Suitable options from our range and supplier choices."],
  ["Consider the application", "Material, operating conditions and technical needs where they matter."],
  ["Quote and confirm", "Product details, quotation and availability."],
  ["Coordinate the order", "Order handling and sourcing, start to finish."],
  ["Stay in touch", "We follow up on your enquiry and supply needs after the sale."],
];
const why = [
  ["Diverse product range", "CNC tooling, precision measurement, abrasives, cutting tools and general hardware in one place."],
  ["Chosen for industry", "Products picked for machining, manufacturing, fabrication and maintenance."],
  ["Customer-oriented", "We work out what you need rather than offering generic recommendations."],
  ["Sourcing flexibility", "Options from available suppliers, matched to your specification."],
  ["Competitive solutions", "Commercially suitable options that still meet the specification."],
  ["Long-term relationships", "Professional communication, transparency and consistency."],
];
export function AboutPage() {
  const stats = [
    ["2002", "Established in Sharjah"],
    [String(industries.length), "Industries served"],
    ["Same day", "Quotes on WhatsApp and email"],
  ];
  return (
    <main>
      {/* Dark hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <img src="/photo/shop-front.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-30" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,24,32,.96),rgba(15,58,79,.6))]" />
        <div className="wrap relative flex flex-col gap-5 py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="text-[13.5px] text-white/70"><a href="/" className="hover:text-white">Home</a> <span aria-hidden="true">/</span> <span className="text-white">About</span></nav>
          <span className="eyebrow text-orange">About Al Kufah</span>
          <h1 className="max-w-[820px] text-[clamp(34px,5vw,64px)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em]">Trusted industrial tools supplier in Sharjah</h1>
          <p className="max-w-[660px] text-[17.5px] leading-relaxed text-white/80">Al Kufah Hardware Trdg. L.L.C is a sourcing partner for industrial tools, hardware and engineering products in the UAE, serving manufacturers, machine shops, fabricators, contractors and maintenance teams.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-line-soft bg-white">
        <div className="wrap grid grid-cols-1 sm:grid-cols-3">
          {stats.map(([n, l]) => (
            <div key={l} className="flex flex-col gap-1 py-7 pr-4">
              <span className="text-[clamp(28px,3.2vw,40px)] font-extrabold leading-none tracking-[-0.02em] text-accent">{n}</span>
              <span className="text-[14px] text-muted">{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Our story + what we do */}
      <section className="py-16 sm:py-24" aria-labelledby="supply-h">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <span className="eyebrow text-accent">Our story</span>
            <h2 id="supply-h" className="text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em]">Industrial tools and engineering products under one roof.</h2>
            <p className="text-[17px] leading-relaxed text-ink-2">Our customers send a model number, a size, a drawing or a photo of the worn tool, and we match it and come back with price and stock. Insize and Mitutoyo measuring tools are on this site now, and more ranges are being added.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="/products/" className="pill pill-lg pill-dark">Browse products<span className="pill-dot"><Icon name="arrow" size={15} strokeWidth={2.3} /></span></a>
              <a href={waLink("Hello Al Kufah Hardware, ")} target="_blank" rel="noopener noreferrer" className="pill pill-lg pill-outline">Talk to sales</a>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {supply.map(([h, t, u]) => (
              <li key={h} className="flex flex-col gap-3 rounded-2xl bg-white p-6 ring-1 ring-line-soft">
                <span className="text-[15px] font-bold uppercase tracking-[0.04em]">{h}</span>
                <span className="text-[15px] leading-relaxed text-muted">{t}</span>
                <span className="mt-auto border-t border-line-soft pt-3 text-[13px] text-muted">{u}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="border-y border-line-soft bg-white py-16 sm:py-20" aria-label="Mission and vision">
        <div className="wrap grid gap-4 md:grid-cols-2">
          <div className="footer-gradient rounded-2xl p-7 text-white sm:p-10">
            <p className="eyebrow mb-4 text-white/60">Our mission</p>
            <p className="text-[clamp(19px,2vw,24px)] leading-snug tracking-[-0.01em]">To give industrial businesses, engineering professionals and manufacturers access to a diverse range of industrial tools, hardware and precision engineering products, with responsive service and long-term relationships.</p>
          </div>
          <div className="rounded-2xl bg-chip p-7 sm:p-10">
            <p className="eyebrow mb-4 text-accent">Our vision</p>
            <p className="text-[clamp(19px,2vw,24px)] leading-snug tracking-[-0.01em]">To be a recognized and dependable name in the UAE industrial hardware and engineering products trade, growing our range and our relationships with manufacturers and suppliers.</p>
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className="py-16 sm:py-24" aria-labelledby="why-h">
        <div className="wrap">
          <div className="mb-10 text-center">
            <p className="eyebrow mb-2 text-accent">Why Al Kufah</p>
            <h2 id="why-h" className="text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.02em]">Why work with us</h2>
          </div>
          <ul className="mx-auto grid max-w-[980px] gap-4 sm:grid-cols-2">
            {why.map(([h, t]) => (
              <li key={h} className="flex items-start gap-3.5 rounded-2xl border border-line-soft bg-white p-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent"><Icon name="check" size={16} strokeWidth={2.4} /></span>
                <span><span className="block pt-1 text-[16px] font-semibold">{h}</span><span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{t}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section className="border-y border-line-soft bg-white py-16 sm:py-24" aria-labelledby="ind-h">
        <div className="wrap">
          <div className="mb-10 max-w-[680px]">
            <p className="eyebrow mb-2 text-accent">Industries we serve</p>
            <h2 id="ind-h" className="text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.02em]">Eight sectors, one supplier</h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-muted">Tools, hardware and precision products for businesses across many industries.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map(([h, t], i) => (
              <li key={h} className="flex flex-col gap-3 rounded-2xl bg-paper p-6 ring-1 ring-line-soft">
                <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-[14px] font-bold text-accent">{i + 1}</span>
                <span className="text-[16px] font-semibold">{h}</span>
                <span className="text-[14.5px] leading-relaxed text-muted">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section className="border-t border-line-soft bg-white py-16 sm:py-24" aria-labelledby="how-h">
        <div className="wrap">
          <div className="mb-10 max-w-[760px]">
            <p className="eyebrow mb-2 text-accent">Our approach</p>
            <h2 id="how-h" className="text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em]">We understand the requirement before we recommend a product</h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {approach.map(([h, t], i) => (
              <li key={h} className="rounded-2xl bg-white p-6 ring-1 ring-line">
                <span className="text-[13px] font-bold tabular-nums text-orange">Step {i + 1}</span>
                <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.01em]">{h}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

export function FaqPage() {
  return (
    <main>
      <PageTop crumb="FAQ" title="Frequently asked questions" text="Prices, delivery, sizes and choosing a tool. Not here? Message us." />
      <Faq />
      <ContactBlock />
    </main>
  );
}

export function ContactPage() {
  const cards: { icon: "pin" | "phone" | "mail" | "chat"; label: string; lines: { text: string; href?: string }[] }[] = [
    { icon: "pin", label: "Shop", lines: [{ text: company.street }, { text: company.area }] },
    { icon: "chat", label: "Mobile and WhatsApp", lines: [{ text: company.mobile, href: tel(company.mobile) }, { text: company.mobile2, href: tel(company.mobile2) }] },
    { icon: "phone", label: "Shop phone", lines: [{ text: company.phone, href: tel(company.phone) }, { text: company.tel2, href: tel(company.tel2) }, { text: `Fax ${company.fax}` }] },
    { icon: "mail", label: "Email", lines: [{ text: company.email, href: `mailto:${company.email}` }, { text: company.email2, href: `mailto:${company.email2}` }] },
  ];
  return (
    <main>
      <section className="border-b border-line-soft bg-white">
        <div className="wrap flex flex-col gap-3 pb-10 pt-8 sm:pt-12">
          <nav aria-label="Breadcrumb" className="text-[13.5px] text-muted"><a href="/" className="hover:text-ink">Home</a> <span aria-hidden="true">/</span> <span className="text-ink-2">Contact</span></nav>
          <h1 className="text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.04] tracking-[-0.035em]">Visit or contact us</h1>
          <p className="max-w-[640px] text-[16.5px] leading-relaxed text-muted">Send a model number or a photo, ask about a tool, or come to the shop in Industrial Area 2, Sharjah. WhatsApp is the fastest way to get a quote.</p>
        </div>
      </section>

      <section className="home-canvas py-10 sm:py-12">
        <div className="wrap grid gap-5 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
          <div className="flex flex-col gap-4">
            {cards.map((c) => (
              <div key={c.label} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-line-soft">
                <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-accent-soft text-accent"><Icon name={c.icon} size={20} /></span>
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="eyebrow text-muted">{c.label}</span>
                  {c.lines.map((l) => l.href
                    ? <a key={l.text} href={l.href} className="break-words text-[16px] font-medium tabular-nums hover:text-accent">{l.text}</a>
                    : <span key={l.text} className="text-[16px] tabular-nums">{l.text}</span>)}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 pt-1">
              <a href={waLink("Hello Al Kufah Hardware, ")} target="_blank" rel="noopener noreferrer" className="pill pill-lg pill-dark">WhatsApp us<span className="pill-dot"><Icon name="chat" size={15} /></span></a>
              <a href={company.map} target="_blank" rel="noopener noreferrer" className="pill pill-lg pill-outline">Get directions<span className="pill-dot"><Icon name="arrow" size={15} strokeWidth={2.3} /></span></a>
            </div>
          </div>
          <div className="min-h-[360px] overflow-hidden rounded-2xl bg-chip ring-1 ring-line-soft lg:min-h-[520px]">
            <iframe
              title="Al Kufah Hardware on Google Maps"
              src="https://maps.google.com/maps?cid=9844171817193774699&hl=en&z=17&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block size-full min-h-[360px] border-0 lg:min-h-[520px]"
            />
          </div>
        </div>
      </section>

      <div className="home-canvas pb-6 sm:pb-10" />
    </main>
  );
}

function ContactBlock() {
  return (
    <section className="home-canvas py-14 sm:py-20" aria-labelledby="contact-h">
      <div className="wrap grid gap-6 lg:grid-cols-2">
        <div>
          <h2 id="contact-h" className="text-[clamp(26px,3vw,38px)] font-bold leading-[1.08] tracking-[-0.03em]">Visit or call us</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{company.street}<br />{company.area}</p>
          <ul className="mt-4 space-y-2 text-[16px] tabular-nums">
            <li><a href={tel(company.mobile)} className="font-semibold hover:text-accent">{company.mobile}</a> <span className="text-muted">mobile</span></li>
            <li><a href={tel(company.mobile2)} className="font-semibold hover:text-accent">{company.mobile2}</a> <span className="text-muted">mobile</span></li>
            <li><a href={tel(company.phone)} className="font-semibold hover:text-accent">{company.phone}</a> <span className="text-muted">telephone</span></li>
            <li><a href={`mailto:${company.email}`} className="font-semibold hover:text-accent">{company.email}</a></li>
            <li><a href={tel(company.tel2)} className="font-semibold hover:text-accent">{company.tel2}</a> <span className="text-muted">telephone</span></li>
            <li><a href={`mailto:${company.email2}`} className="font-semibold hover:text-accent">{company.email2}</a></li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={waLink("Hello Al Kufah Hardware, ")} target="_blank" rel="noopener noreferrer" className="pill pill-lg pill-dark">WhatsApp<span className="pill-dot"><Icon name="chat" size={15} /></span></a>
            <a href={company.map} target="_blank" rel="noopener noreferrer" className="pill pill-lg pill-outline">Open in Google Maps</a>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-6 ring-1 ring-line-soft">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Good to know</p>
          <ul className="mt-3 divide-y divide-line-soft text-[15.5px]">
            {[["Quotes", "Same working day"], ["Delivery", "Free over AED 500 across the UAE"], ["Brands online now", "Insize, Mitutoyo, Volkel"], ["More brands", "Adding soon"]].map(([k, v]) => (
              <li key={k} className="flex justify-between gap-4 py-3"><span className="text-muted">{k}</span><span className="text-right font-semibold">{v}</span></li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl bg-chip ring-1 ring-line-soft lg:col-span-2">
          <iframe
            title="Al Kufah Hardware on Google Maps"
            src="https://maps.google.com/maps?cid=9844171817193774699&hl=en&z=17&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[320px] w-full border-0 sm:h-[380px]"
          />
        </div>
      </div>
    </section>
  );
}

/* ───────── Cart page ───────── */
export function CartPage() {
  const { lines, count, setQty, remove, clear, message } = useStore();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const ready = lines.length > 0;
  const text = message(name.trim(), note.trim());
  const field = "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[15.5px] outline-none transition placeholder:text-muted focus:border-ink";
  return (
    <main>
      <PageTop crumb="Cart" title="Your cart" text="Review your items and quantities, then send them on WhatsApp or email. We confirm price, stock and delivery the same working day." />
      <section className="home-canvas pb-16 pt-6 sm:pb-24" aria-label="Cart">
        <div className="wrap grid items-start gap-6 lg:grid-cols-[1fr_380px]">
          <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line-soft">
            {!ready ? (
              <div className="grid place-items-center gap-4 p-10 text-center">
                <p className="max-w-[380px] text-[16px] text-ink-2">Your cart is empty. Open any product and press Add to quote.</p>
                <a href="/products/" className="pill pill-lg pill-dark">Browse products<span className="pill-dot"><Icon name="arrow" size={15} strokeWidth={2.3} /></span></a>
              </div>
            ) : (
              <>
                <ul className="divide-y divide-line-soft">
                  {lines.map((l) => {
                    const p = byId(l.id);
                    return (
                      <li key={l.key} className="flex flex-wrap items-center gap-4 p-4 sm:p-5">
                        <a href={`/products/${p.id}/`} className="grid size-[72px] shrink-0 place-items-center rounded-lg bg-[#F3F4F1] p-1.5 ring-1 ring-line-soft">{p.img && <img src={thumb(p)} alt="" className="size-full object-contain mix-blend-multiply" />}</a>
                        <div className="min-w-0 flex-1 basis-[200px]">
                          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted">{brandName(p)}</p>
                          <a href={`/products/${p.id}/`} className="block font-semibold leading-snug hover:text-accent">{p.name}</a>
                          <p className="text-[13px] text-muted">{p.code ? `Model ${p.code}` : brandName(p)}{l.size ? `, ${l.size}` : ""}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="inline-flex h-10 items-center overflow-hidden rounded-lg border border-line">
                            <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Fewer" className="grid h-full w-10 place-items-center hover:bg-chip"><Icon name="minus" size={14} /></button>
                            <input aria-label="Quantity" inputMode="numeric" value={l.qty} onChange={(e) => setQty(l.key, parseInt(e.target.value.replace(/\D/g, ""), 10))} className="h-full w-12 border-x border-line text-center tabular-nums outline-none" />
                            <button type="button" onClick={() => setQty(l.key, l.qty + 1)} aria-label="More" className="grid h-full w-10 place-items-center hover:bg-chip"><Icon name="plus" size={14} /></button>
                          </div>
                          <button type="button" onClick={() => remove(l.key)} aria-label={`Remove ${p.name}`} className="grid size-10 place-items-center rounded-lg text-muted hover:bg-chip hover:text-ink"><Icon name="trash" size={17} /></button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex items-center justify-between gap-3 border-t border-line-soft bg-chip px-5 py-3.5 text-[14px] text-muted">
                  <span>{lines.length} product{lines.length === 1 ? "" : "s"} &middot; {count} item{count === 1 ? "" : "s"} in total</span>
                  <button type="button" onClick={clear} className="font-semibold text-ink hover:underline">Clear cart</button>
                </div>
              </>
            )}
          </div>

          <aside className="rounded-2xl bg-white p-6 ring-1 ring-line-soft lg:sticky lg:top-24">
            <h2 className="text-[22px] font-bold tracking-[-0.02em]">Checkout</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">Send your cart to our sales team. We confirm prices, availability and delivery, then you pay by cash, card, transfer or cheque.</p>
            <label className="mt-5 block text-[14px] font-semibold">Your name or company
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="organization" className={field} placeholder="Name" />
            </label>
            <label className="mt-4 block text-[14px] font-semibold">Other requirements
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} className={field} />
            </label>
            <div className="mt-5 grid gap-2.5">
              <SendButton className="fw-full" solid kind="wa" label={`WhatsApp ${company.mobile}`} doneLabel="Cart sent on WhatsApp" disabled={!ready} onSend={() => { window.open(waTo(company.mobile, text), "_blank", "noopener"); }} />
              <SendButton className="fw-full" solid kind="wa" label={`WhatsApp ${company.mobile2}`} doneLabel="Cart sent on WhatsApp" disabled={!ready} onSend={() => { window.open(waTo(company.mobile2, text), "_blank", "noopener"); }} />
              <a aria-disabled={!ready} href={ready ? mailLink(text) : undefined} className={`pill pill-lg justify-center ${ready ? "pill-dark" : "pointer-events-none bg-chip text-muted"}`}>Checkout by email</a>
            </div>
            <p className="mt-4 text-[13px] text-muted">Your cart is saved on this device until you clear it.</p>
          </aside>
        </div>
      </section>
    </main>
  );
}

export function BrandsPage() {
  return (
    <main>
      <section className="border-b border-line-soft bg-white pb-8 pt-6 sm:pt-8">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-4 text-[13.5px] text-muted"><a href="/" className="hover:text-ink">Home</a> <span aria-hidden="true">/</span> <span className="text-ink-2">Brands</span></nav>
          <p className="eyebrow mb-2 text-accent">Brands</p>
          <h1 className="text-[clamp(30px,4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">Brands we supply</h1>
          <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-muted">Pick a brand to see its full range. More brands are being added.</p>
        </div>
      </section>
      <section className="home-canvas pb-16 pt-8 sm:pb-24">
        <ul className="wrap grid gap-4 sm:grid-cols-2">
          {BRANDS.map((b) => {
            const info = brandInfo[b.id];
            const list = products.filter((p) => (p.brand ?? "insize") === b.id);
            return (
              <li key={b.id} style={brandVars({ brand: b.id }) as CSSProperties}>
                <a href={`/brands/${b.id}/`} className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-line-soft transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(21,23,26,.35)] sm:p-8">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-accent" />
                  <span className={`block h-14 overflow-hidden rounded-lg bg-white ring-1 ring-line-soft ${info.name === "Edge Hoge" ? "w-fit" : "w-44 p-2"}`}><img src={info.logo} alt={info.name} className={info.name === "Edge Hoge" ? "h-full w-auto" : "h-full w-full object-contain"} /></span>
                  <p className="eyebrow mt-6 text-accent">{info.origin}</p>
                  <h2 className="mt-1 text-[28px] font-bold tracking-[-0.02em]">{info.name}</h2>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{info.text}</p>
                  <span className="mt-5 flex -space-x-3">
                    {list.filter((p) => p.img).slice(0, 5).map((p) => <span key={p.id} className="grid size-14 place-items-center rounded-full bg-[#F3F4F1] p-1.5 ring-2 ring-white"><img src={thumb(p)} alt="" className="size-full object-contain mix-blend-multiply" /></span>)}
                  </span>
                  <span className="nudge-host mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-accent">Shop all {list.length} {info.name} products <Icon name="arrow" size={15} strokeWidth={2.2} className="nudge" /></span>
                </a>
              </li>
            );
          })}
          <li className="grid min-h-[200px] place-items-center rounded-2xl border border-dashed border-line bg-white/50 p-6 text-center text-[13px] font-semibold uppercase tracking-[0.12em] text-muted sm:col-span-2">More brands adding soon</li>
        </ul>
      </section>
    </main>
  );
}
