"use client";
import { SendButton } from "./send-button";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { thumb, announcements, brandInfo, brandName, categories, company, products, byId, site, tel, comingSoon } from "@/lib/data";
import { Icon } from "./Icons";
import { mailLink, useStore, waLink } from "./store";

const allLinks: { href: string; label: string; menu?: boolean; hidden?: boolean }[] = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Products", menu: true },
  { href: "/brands/", label: "Brands" },
  { href: "/about/", label: "About" },
  { href: "/find-your-tool/", label: "Find your tool", hidden: true }, // hidden for now; page still exists
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];
const links = allLinks.filter((l) => !l.hidden);

/* ───────── Slim top bar ───────── */
export function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % announcements.length), 4500);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="footer-gradient text-white">
      <div className="wrap flex h-9 items-center justify-center text-center text-[12.5px]">
        <p key={i} className="anim-msg truncate font-medium text-white/90" aria-live="polite">{announcements[i]}</p>
      </div>
    </div>
  );
}

/* ───────── Header ───────── */
export function Header() {
  const { count, setPanel, panel } = useStore();
  const path = usePathname() || "/";
  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E7E4] bg-white lg:bg-white/95 lg:backdrop-blur-md">
      <div className="wrap flex flex-nowrap items-center gap-x-2.5 py-2.5 sm:gap-x-4 lg:h-[84px] lg:py-0">
        <a href="/" aria-label="Al Kufah Hardware, home" className="flex shrink-0 items-center transition hover:opacity-80">
          <img src="/logo.png" alt="Al Kufah Hardware Trdg. L.L.C" width={220} height={54} className="h-9 w-auto sm:h-12" />
        </a>

        <nav aria-label="Main" className="ml-2 hidden lg:block xl:ml-4">
          <ul className="relative inline-flex gap-0.5 rounded-lg p-1">
            {links.map((l, n) => (
              <li key={l.href} className="group relative shrink-0">
                <a href={l.href} className={`liquid liquid-soft inline-flex h-9 items-center gap-1 rounded-md px-3.5 text-[14.5px] transition-colors duration-150 ${l.href === (["/find-your-tool","/products","/brands","/about","/faq"].map((x) => x + "/").find((x) => path.startsWith(x.slice(0, -1))) ?? "/") ? "bg-white font-semibold text-ink shadow-[0_1px_2px_rgba(21,23,26,.08)]" : "font-medium text-ink-2 hover:bg-white/70 hover:text-ink group-hover:bg-white/70 group-hover:text-ink"}`}>
                  {l.label}
                  {l.menu && <Icon name="chev-down" size={14} strokeWidth={2} className="transition group-hover:rotate-180" />}
                </a>
                {l.menu && <ProductsMenu />}
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 flex-1 lg:ml-auto lg:w-[220px] lg:flex-none xl:w-[260px]">
          <SearchBox />
        </div>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
          <a href={site.phoneHref} aria-label={`Call ${site.phone}`} title={site.phone} className="icon-btn liquid liquid-soft hidden sm:grid">
            <Icon name="phone" size={18} strokeWidth={1.8} />
          </a>
          <button type="button" onClick={() => { window.location.href = "/cart/"; }} aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`} className="liquid relative ml-1 inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 active:scale-95 sm:ml-1.5 sm:pl-3.5 sm:pr-2">
            <Icon name="cart" size={18} strokeWidth={1.9} />
            <span className="hidden sm:inline">Cart</span>
            <span className={`grid h-6 min-w-6 place-items-center rounded-md px-1.5 text-[11px] font-bold ${count > 0 ? "bg-orange text-white" : "bg-white/15 text-white"} max-sm:absolute max-sm:-right-1 max-sm:-top-1 max-sm:h-5 max-sm:min-w-5 max-sm:ring-2 max-sm:ring-white ${count > 0 ? "" : "max-sm:hidden"}`}>{count}</span>
          </button>
          <button type="button" onClick={() => setPanel(panel === "menu" ? null : "menu")} aria-label={panel === "menu" ? "Close menu" : "Open menu"} aria-expanded={panel === "menu"} className="icon-btn liquid liquid-soft lg:hidden">
            <Icon name={panel === "menu" ? "x" : "menu"} size={20} strokeWidth={1.9} />
          </button>
        </div>
      </div>
      <span aria-hidden="true" className="scroll-progress" />
    </header>
  );
}

function ProductsMenu() {
  return (
    <div className="invisible absolute -left-24 top-full z-50 hidden w-[720px] pt-[22px] opacity-0 transition-opacity duration-150 group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:opacity-100 lg:block">
      <div className="grid grid-cols-[2fr_1fr] gap-6 rounded-lg border border-line bg-white p-5 shadow-[0_24px_48px_rgba(21,23,26,.14)]">
        <div>
          <p className="eyebrow mb-3 text-muted">Product categories</p>
          <ul className="grid grid-cols-2 gap-x-2">
            {categories.map((c) => (
              <li key={c.id}>
                <a href={`/products/?c=${c.id}`} className="-mx-2.5 flex min-h-9 items-center rounded-md px-2.5 text-[14px] text-ink-2 transition-colors duration-150 hover:bg-chip hover:text-ink">{c.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3 text-muted">Brands</p>
          <ul>
            {(["insize", "mitutoyo", "volkel", "edgehoge"] as const).map((b) => (
              <li key={b}><a href={`/brands/${b}/`} className="-mx-2.5 flex min-h-9 items-center gap-2.5 rounded-md px-2.5 text-[14px] font-semibold text-ink-2 transition-colors duration-150 hover:bg-chip hover:text-ink"><img src={brandInfo[b].logo} alt="" className="h-4 w-12 object-contain" />{brandInfo[b].name}</a></li>
            ))}
            {[0].map((n) => (
              <li key={n} className="flex min-h-9 items-center text-[14px] text-muted">Brand coming soon</li>
            ))}
          </ul>
          <a href="/products/" className="nudge-host mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent">
            All products
            <Icon name="arrow" size={15} strokeWidth={2.2} className="nudge" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ───────── Search (type to see matches) ───────── */
function SearchBox() {
  const { open } = useStore();
  const [q, setQ] = useState("");
  const [focus, setFocus] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const words = t.split(/\s+/);
    return products.filter((p) => {
      const hay = [p.name, p.code, p.short, categories.find((c) => c.id === p.cat)?.name, ...(p.tags ?? [])].join(" ").toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [q]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || t.closest("input, textarea, select")) return;
      e.preventDefault();
      input.current?.focus();
    };
    const onDown = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setFocus(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("mousedown", onDown); };
  }, []);
  const pick = (id: string) => { setFocus(false); setQ(""); open(id); };
  const show = focus && q.trim().length > 0;
  return (
    <div ref={box} className="relative">
      <form role="search" onSubmit={(e) => { e.preventDefault(); if (results[0]) pick(results[0].id); }} className="relative">
        <label htmlFor="site-search" className="sr-only">Search products</label>
        <Icon name="search" size={17} strokeWidth={1.9} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          id="site-search"
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocus(true)}
          placeholder="Search tools"
          autoComplete="off"
          className="h-10 w-full rounded-lg border border-line bg-chip pl-10 pr-3 text-[14.5px] outline-none transition placeholder:text-muted focus:border-ink focus:bg-white"
        />
      </form>
      {show && (
        <div className="anim-drop absolute right-0 top-[calc(100%+8px)] z-50 w-[min(92vw,420px)] overflow-hidden rounded-lg border border-line bg-white shadow-[0_24px_48px_rgba(21,23,26,.14)]">
          {results.length === 0 ? (
            <p className="p-4 text-[14.5px] text-muted">
              Nothing under that name yet. <a className="font-semibold text-accent hover:underline" href={waLink(`Hello Al Kufah Hardware, do you have: ${q}`)} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>.
            </p>
          ) : (
            <ul className="max-h-[60vh] overflow-auto py-1">
              {results.slice(0, 8).map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => pick(p.id)} className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-chip">
                    <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#F3F4F1] p-1">{p.img && <img src={thumb(p)} alt="" className="size-full object-contain mix-blend-multiply" />}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-[14.5px] font-semibold">{p.name}</span>
                      <span className="block text-[12.5px] text-muted">{brandName(p)}{p.code ? ` ${p.code}` : ""}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

/* ───────── Phone menu ───────── */
export function MobileMenu() {
  const { panel, setPanel } = useStore();
  if (panel !== "menu") return null;
  return (
    <nav aria-label="Main" className="anim-drop fixed inset-x-0 top-[64px] bottom-0 z-30 overflow-auto border-t border-line-soft bg-white lg:hidden">
      <ul className="wrap flex flex-col py-2">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setPanel(null)} className="flex h-12 items-center justify-between border-b border-line-soft text-[17px] font-medium text-ink-2">
              {l.label === "Products" ? "All products" : l.label}
              <Icon name="chev" size={16} strokeWidth={2} className="text-muted" />
            </a>
          </li>
        ))}
        <li className="flex gap-2 pb-2 pt-4">
          <a href={site.phoneHref} className="pill pill-outline flex-1 justify-center"><Icon name="phone" size={16} />Call</a>
          <a href={waLink("Hello Al Kufah Hardware, ")} target="_blank" rel="noopener noreferrer" className="pill pill-dark flex-1 justify-center"><Icon name="chat" size={16} />WhatsApp</a>
        </li>
      </ul>
    </nav>
  );
}

/* ───────── Quote list drawer ───────── */
export function Cart() {
  const { panel, setPanel, lines, setQty, remove, clear, message, open } = useStore();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  if (panel !== "cart") return null;
  const text = message(name.trim(), note.trim());
  const ready = lines.length > 0;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your quote list">
      <button type="button" aria-label="Close quote list" onClick={() => setPanel(null)} className="absolute inset-0 bg-ink/60" />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-[520px] flex-col bg-paper">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Your quote list</h2>
          <button type="button" onClick={() => setPanel(null)} className="icon-btn" aria-label="Close"><Icon name="x" size={18} /></button>
        </div>
        <div className="flex-1 overflow-auto px-5 py-4">
          {!ready && <p className="text-muted">Nothing here yet. Open any product and press Add to quote. We reply with price and stock the same day.</p>}
          <ul className="flex flex-col gap-2">
            {lines.map((l) => {
              const p = byId(l.id);
              return (
                <li key={l.key} className="flex gap-3 rounded-xl bg-white p-3 ring-1 ring-line-soft">
                  <span className="grid size-20 shrink-0 place-items-center rounded-lg bg-[#F3F4F1] p-1.5">{p.img && <img src={thumb(p)} alt="" className="size-full object-contain mix-blend-multiply" />}</span>
                  <div className="min-w-0 flex-1">
                    <button type="button" onClick={() => { setPanel(null); open(p.id); }} className="text-left font-semibold leading-snug hover:text-accent">{p.name}</button>
                    <p className="text-[13px] text-muted">{brandName(p)}{p.code ? ` ${p.code}` : ""}{l.size ? `, ${l.size}` : ""}</p>
                    <div className="mt-2 flex items-center gap-1.5">
                      <button type="button" onClick={() => setQty(l.key, l.qty - 1)} className="grid size-9 place-items-center rounded-md bg-chip hover:bg-line" aria-label="Fewer"><Icon name="minus" size={14} /></button>
                      <input aria-label="Quantity" inputMode="numeric" value={l.qty} onChange={(e) => setQty(l.key, parseInt(e.target.value.replace(/\D/g, ""), 10))} className="h-9 w-12 rounded-md bg-chip text-center tabular-nums" />
                      <button type="button" onClick={() => setQty(l.key, l.qty + 1)} className="grid size-9 place-items-center rounded-md bg-chip hover:bg-line" aria-label="More"><Icon name="plus" size={14} /></button>
                      <button type="button" onClick={() => remove(l.key)} className="ml-auto px-2 text-[13px] text-muted underline underline-offset-4 hover:text-ink">Remove</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          {ready && (
            <div className="mt-5 space-y-3">
              <label className="block"><span className="text-[13px] font-semibold">Your name or company</span>
                <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 h-12 w-full rounded-lg border border-line bg-white px-4" autoComplete="organization" /></label>
              <label className="block"><span className="text-[13px] font-semibold">Note (size, quantity, delivery)</span>
                <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="mt-1 w-full rounded-lg border border-line bg-white px-4 py-3" /></label>
            </div>
          )}
        </div>
        <div className="footer-gradient p-5 text-white">
          <div className="grid gap-2">
            <SendButton className="fw-full" kind="wa" label="Send on WhatsApp" doneLabel="Quote sent on WhatsApp" disabled={!ready} onSend={() => { window.open(waLink(text), "_blank", "noopener"); }} />
            <a aria-disabled={!ready} href={ready ? mailLink(text) : undefined} className={`pill pill-lg justify-center ${ready ? "pill-dark" : "pointer-events-none bg-white/20 text-white/70"}`}>Send by email</a>
          </div>
          {ready && <button type="button" onClick={clear} className="mt-3 text-[13px] underline underline-offset-4">Clear the list</button>}
        </div>
      </aside>
    </div>
  );
}

export function Toast() {
  const { added } = useStore();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4">
      {added && <p className="anim-msg rounded-lg bg-ink px-5 py-3 text-[14.5px] text-white">Added to quote: {added}</p>}
    </div>
  );
}

export { company, tel, comingSoon, mailLink };
