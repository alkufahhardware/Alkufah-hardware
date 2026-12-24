"use client";
import { useEffect, useState } from "react";
import { thumb, testimonials, brandEdit, brands, byId, comingSoon, company, faqs, features, featuredIds, guideRows, industryCards, products, site, tel } from "@/lib/data";
import { Icon } from "./Icons";
import { ProductCard } from "./ProductCard";
import { useStore, waLink } from "./store";

function Head({ eyebrow, title, id, action }: { eyebrow?: string; title: string; id: string; action?: React.ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
      <div>
        {eyebrow && <p className="eyebrow mb-2 text-accent">{eyebrow}</p>}
        <h2 id={id} className="text-[clamp(26px,3vw,38px)] font-bold leading-[1.08] tracking-[-0.03em]">{title}</h2>
      </div>
      {action}
    </div>
  );
}

/* ───────── Trust strip ───────── */
export function TrustStrip() {
  return (
    <section aria-label="Why buy from Al Kufah" className="border-b border-line-soft bg-white">
      <ul className="wrap grid grid-cols-1 sm:grid-cols-3">
        {features.map((f, i) => (
          <li key={f.title} className={`flex items-start gap-3 px-1 py-4 sm:px-4 sm:py-5 lg:py-6 ${i > 0 ? "max-sm:border-t sm:border-l border-line-soft" : ""}`}>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent"><Icon name={f.icon} size={19} strokeWidth={1.8} /></span>
            <span className="min-w-0">
              <span className="block text-[14.5px] font-semibold leading-tight sm:text-[15.5px]">{f.title}</span>
              <span className="mt-1 block text-[13px] leading-snug text-muted sm:text-[14px]">{f.short}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── Brand marquee: Insize live, the rest "Adding soon" ───────── */
export function BrandMarquee() {
  const live = brands.filter((b) => b.live);
  const tiles: ({ id: string; logo?: string; name?: string } | null)[] = [...live, ...Array.from({ length: 7 }, () => null)];
  return (
    <section aria-label="Brands" className="home-canvas py-8 sm:py-9">
      <p className="wrap mb-4 text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-muted sm:mb-5 sm:text-[13px]">Brands we supply</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max">
          {[0, 1].map((t) => (
            <ul key={t} aria-hidden={t === 1 || undefined} className="animate-marquee flex w-max items-center" style={{ ["--duration" as string]: "34s", ["--gap" as string]: "12px", gap: "12px" }}>
              {tiles.map((b, i) => (
                <li key={i} className={`grid h-[68px] w-[150px] shrink-0 place-items-center rounded-xl p-3 sm:h-[84px] sm:w-[190px] sm:p-4 ${b ? "bg-white ring-1 ring-line-soft transition hover:ring-accent" : "border border-dashed border-line bg-white/50 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted sm:text-[12.5px]"}`}>
                  {b ? (
                    <a href={`/brands/${b.id}/`} tabIndex={t === 1 ? -1 : undefined} aria-label={`Shop ${b.name} products`} className="grid size-full place-items-center rounded-lg transition hover:scale-[1.04]">
                      <img src={b.logo} alt={t === 0 ? b.name : ""} className="max-h-[70%] max-w-[75%] object-contain" />
                    </a>
                  ) : "Adding soon"}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Shop by category (Insize live, the rest coming soon) ───────── */
export function Categories() {
  const thumbs = products.filter((p) => p.img).slice(0, 6);
  return (
    <section id="categories" aria-labelledby="cat-h" className="home-canvas pb-12 pt-4 sm:pb-20 sm:pt-6">
      <div className="wrap">
        <Head eyebrow="Shop by category" title="Categories" id="cat-h" />
        <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
          {[
            { href: "/products/?group=measuring", title: "Measuring tools", sub: "Insize and Mitutoyo", ids: ["1108", "mitutoyo-103-137", "3203"], n: products.filter((p) => (p.brand ?? "insize") !== "edgehoge" && p.cat !== "threading-tools").length },
            { href: "/products/?group=threading", title: "Threading tools", sub: "Volkel and Edge Hoge taps and dies", ids: ["volkel-hand-taps", "volkel-dies", "volkel-tap-die-sets"], n: products.filter((p) => p.cat === "threading-tools").length },
            { href: "/products/?group=cnc", title: "CNC and Lathe tools", sub: "Edge Hoge end mills, drills and chucks", ids: ["edgehoge-cnc-carbide-end-mills", "edgehoge-drill-bits", "edgehoge-lathe-chucks"], n: products.filter((p) => p.brand === "edgehoge" && p.cat !== "threading-tools").length },
          ].map((c) => (
            <li key={c.title} className="col-span-3 sm:col-span-2">
              <a href={c.href} className="group flex h-full min-h-[220px] flex-col justify-between gap-5 sm:min-h-[270px] rounded-2xl bg-white p-4 ring-1 ring-line-soft transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(21,23,26,.35)] sm:p-5">
                <span aria-hidden="true" className="flex -space-x-5">
                  {c.ids.map((id) => (<span key={id} className="grid size-[88px] place-items-center rounded-full bg-white p-2 ring-2 ring-line-soft sm:size-[132px] sm:p-3"><img src={thumb(byId(id))} alt="" className="size-full object-contain" /></span>))}
                </span>
                <span className="block">
                  <span className="block text-[17px] font-bold leading-tight tracking-[-0.02em] sm:text-[21px]">{c.title}</span>
                  <span className="mt-1 block text-[13px] text-muted sm:text-[14px]">{c.sub} · {c.n} products</span>
                </span>
              </a>
            </li>
          ))}
          {Array.from({ length: 2 }, (_, i) => (
            <li key={i} className="grid aspect-square place-items-center rounded-2xl border border-dashed border-line bg-white/50 p-2 text-center text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted sm:text-[12.5px] sm:tracking-[0.14em]">Adding soon</li>
          ))}
          <li>
            <a href="#products" className="group footer-gradient relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl p-2.5 text-white sm:p-4">
              <span aria-hidden="true" className="flex -space-x-2">
                {thumbs.slice(0, 3).map((p, i) => (
                  <span key={p.id} style={{ ["--i" as string]: i }} className="all-thumb grid size-7 place-items-center rounded-full bg-white p-1 ring-2 ring-accent sm:size-10"><img src={p.img} alt="" className="size-full object-contain" /></span>
                ))}
              </span>
              <span className="text-[12px] font-semibold leading-tight sm:text-[16px]">All products<span className="nudge-host mt-1 flex items-center gap-1 text-[11px] text-white/80 sm:text-[13px]">Shop now <Icon name="arrow" size={12} strokeWidth={2.2} className="nudge" /></span></span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}


/* ───────── Featured + full Insize range ───────── */
export function Featured() {
  const [all, setAll] = useState(false);
  const list = all ? products : featuredIds.map((id) => byId(id)).filter(Boolean);
  return (
    <section id="products" aria-labelledby="feat-h" className="bg-white py-14 sm:py-20">
      <div className="wrap">
        <Head
          eyebrow="Insize, Mitutoyo, Volkel and Edge Hoge"
          title={all ? "All products" : "Featured tools"}
          id="feat-h"
          action={
            <button type="button" onClick={() => setAll((v) => !v)} className="pill pill-outline">
              {all ? "Show featured only" : `View all ${products.length}`}
              <span className="pill-dot"><Icon name="arrow" size={14} strokeWidth={2.3} /></span>
            </button>
          }
        />
        <ul className={all ? "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" : "-mx-4 flex scroll-px-4 snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"}>
          {list.map((p) => (<li key={p.id} className={all ? "flex" : "flex w-[72%] shrink-0 snap-start sm:w-auto"}><div className="flex w-full"><ProductCard p={p} /></div></li>))}
        </ul>
        <p className="mt-6 text-[14px] text-muted">Prices depend on size and stock. Add tools to your quote list and we reply the same working day.</p>
      </div>
    </section>
  );
}

/* ───────── The Brand Edit ───────── */
export function BrandEdit() {
  const [i, setI] = useState(0);
  const n = brandEdit.length;
  const b = brandEdit[i];
  const logo = brands.find((x) => x.id === b.brand);
  const { open } = useStore();
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const DELAY = 5000;
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(m.matches);
    const on = () => setReduce(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    if (paused || reduce || n < 2) return;
    const t = window.setTimeout(() => { if (!document.hidden) setI((x) => (x + 1) % n); }, DELAY);
    return () => window.clearTimeout(t);
  }, [i, paused, reduce, n]);
  return (
    <section id="brand-edit" aria-labelledby="be-h" className="home-canvas py-14 sm:py-20" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <style>{`@keyframes be-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes be-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
      <div className="wrap">
        <Head eyebrow="The Brand Edit" title="One brand at a time" id="be-h" action={
          <div className="flex gap-2">
            <button type="button" aria-label="Previous brand" onClick={() => setI((i + n - 1) % n)} className="icon-btn"><Icon name="arrow" size={16} className="rotate-180" /></button>
            <button type="button" aria-label="Next brand" onClick={() => setI((i + 1) % n)} className="icon-btn"><Icon name="arrow" size={16} /></button>
          </div>
        } />
        <article key={i} style={{ animation: reduce ? undefined : "be-in .45s ease both" }} className="grid overflow-hidden rounded-[10px] bg-white shadow-[0_1px_2px_rgba(21,23,26,.05),0_24px_48px_-32px_rgba(21,23,26,.35)] ring-1 ring-line-soft lg:grid-cols-[0.82fr_1fr]" aria-label={`${i + 1} of ${n}: ${b.name}`}>
          <div className="footer-gradient-light relative flex min-h-[280px] flex-col justify-between gap-6 sm:min-h-[340px] sm:gap-8 overflow-hidden p-6 sm:p-10">
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-[0.2em] -right-[0.05em] select-none whitespace-nowrap text-[clamp(90px,12vw,170px)] font-extrabold leading-none tracking-[-0.06em] text-accent/[0.12]">{b.name}</span>
            <span className="relative flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-2">
              <span>No. {String(i + 1).padStart(2, "0")} · The Brand Edit</span>
              <span>{b.live ? b.tag : "Coming soon"}</span>
            </span>
            <div className="relative">
              {logo && <span className={`mb-5 block h-14 overflow-hidden rounded-lg bg-white ring-1 ring-line-soft ${logo.id === "edgehoge" ? "w-fit" : "w-40 p-2"}`}><img src={logo.logo} alt="" className={logo.id === "edgehoge" ? "h-full w-auto" : "h-full w-full object-contain"} /></span>}
              <h3 className="text-[clamp(34px,4.4vw,56px)] font-bold leading-none tracking-[-0.04em]">{b.name}</h3>
              <p className="mt-3 max-w-[360px] text-[15.5px] leading-relaxed text-ink-2">{b.note}</p>
              {b.live ? (
                <a href={`/brands/${b.brand}/`} className="pill pill-lg pill-dark mt-6">Shop all {b.name}<span className="pill-dot"><Icon name="arrow" size={15} strokeWidth={2.3} /></span></a>
              ) : (
                <a href={waLink(`Hello Al Kufah Hardware, please tell me when ${b.name} products are available.`)} target="_blank" rel="noopener noreferrer" className="pill pill-lg pill-outline mt-6">Ask about {b.name}</a>
              )}
            </div>
          </div>
          <div className="p-6 sm:p-10">
            {b.live ? (
              <ol className="grid gap-4">
                {b.ids.map(([id, label], k) => {
                  const p = byId(id);
                  return (
                    <li key={id}>
                      <button type="button" onClick={() => open(id)} className="nudge-host group grid w-full grid-cols-[96px_1fr_auto] items-center gap-4 rounded-xl p-2 text-left transition hover:bg-chip sm:grid-cols-[132px_1fr_auto]">
                        <span className="grid aspect-[4/3] place-items-center rounded-lg bg-[#F3F4F1] p-2">{p.img && <img src={thumb(p)} alt="" loading="lazy" className="size-full object-contain mix-blend-multiply" />}</span>
                        <span>
                          <span className="text-[12px] font-semibold tabular-nums text-accent">{String(k + 1).padStart(2, "0")}</span>
                          <span className="block text-[17px] font-semibold leading-snug">{p.name}</span>
                          <span className="block text-[13.5px] text-muted">{label}</span>
                        </span>
                        <Icon name="arrow" size={18} strokeWidth={2} className="nudge text-muted" />
                      </button>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <div className="grid h-full min-h-[240px] place-items-center rounded-xl bg-chip p-8 text-center">
                <p className="max-w-[320px] text-[15.5px] text-ink-2">{b.name} is stocked at the shop. We are adding it to the website. Send us the code you need on WhatsApp for a same-day quote.</p>
              </div>
            )}
          </div>
        </article>
        <ol className="mt-5 flex justify-center gap-1.5" aria-label="Brands">
          {brandEdit.map((x, k) => (
            <li key={x.brand}><button type="button" onClick={() => setI(k)} aria-label={x.name} aria-current={k === i || undefined} className="grid h-6 place-items-center"><span className={`relative block h-1 overflow-hidden rounded-full transition-all ${k === i ? "w-10 bg-ink/15" : "w-4 bg-ink/20"}`}>{k === i && <span key={i} className="absolute inset-0 origin-left rounded-full bg-accent" style={paused || reduce ? undefined : { animation: `be-fill ${DELAY}ms linear both` }} />}</span></button></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Industries ───────── */
export function Industries() {
  return (
    <section id="industries" aria-labelledby="ind-h" className="bg-white py-14 sm:py-20">
      <div className="wrap">
        <Head eyebrow="Who we supply" title="Tools for the trades that make things" id="ind-h" />
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {industryCards.map((c) => (
            <li key={c.title} className="group overflow-hidden rounded-2xl bg-white ring-1 ring-line-soft">
              <div className="aspect-[4/3] overflow-hidden bg-chip"><img src={c.image} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="p-3.5 sm:p-5">
                <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] sm:text-[18px]">{c.title}</h3>
                <p className="mt-1 text-[13px] leading-snug text-muted sm:mt-1.5 sm:text-[14.5px]">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── About / at a glance ───────── */
export function About({ onAboutPage = false }: { onAboutPage?: boolean }) {
  return (
    <section id="about" aria-labelledby="about-h" className="home-canvas py-14 sm:py-20">
      <div className="wrap grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <figure className="relative lg:col-span-5 lg:order-2">
          <div className="overflow-hidden rounded-2xl bg-chip ring-1 ring-line-soft">
            <img src="/photo/shop-front.jpg" alt="The Al Kufah Hardware shop front in Sharjah, with tools on display behind the glass doors" width={854} height={922} loading="lazy" className="aspect-[5/5.2] w-full object-cover object-top" />
          </div>
          <figcaption className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_18px_40px_-20px_rgba(21,23,26,.45)] ring-1 ring-line-soft sm:left-6">
            <span className="text-[26px] font-bold leading-none tracking-[-0.04em] text-accent">2002</span>
            <span className="text-[13px] font-semibold leading-tight text-ink-2">established<br />in Sharjah</span>
          </figcaption>
        </figure>

        <div className="mt-2 lg:order-1 lg:col-span-7 lg:mt-0">
          <p className="eyebrow mb-2 text-accent">About us</p>
          <h2 id="about-h" className="text-[clamp(26px,3vw,40px)] font-bold leading-[1.08] tracking-[-0.03em]">The Sharjah counter for measuring and machine tools</h2>
          <p className="mt-4 max-w-[620px] text-[16.5px] leading-relaxed text-ink-2">Al Kufah Hardware Trdg. L.L.C has sold lathe, CNC and measuring tools since 2002, mostly to people who need the right part today. Machine shops, fabrication yards and maintenance crews send us a model number, a size, a drawing or a photo of the worn tool, and we match it and come back with price and stock.</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ["shield", "Genuine Insize", "Authorized dealer in the UAE"],
              ["clock", "Same-day quotes", "Reply the same working day"],
              ["truck", "UAE delivery", "Free over AED 500"],
            ].map(([ic, h, t]) => (
              <li key={h} className="flex items-start gap-3 rounded-xl bg-white p-3.5 ring-1 ring-line-soft">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent"><Icon name={ic as "shield"} size={17} strokeWidth={1.8} /></span>
                <span><span className="block text-[14.5px] font-semibold leading-tight">{h}</span><span className="mt-0.5 block text-[13px] leading-snug text-muted">{t}</span></span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {!onAboutPage && (<a href="/about/" className="pill pill-lg pill-dark">More about us<span className="pill-dot"><Icon name="arrow" size={15} strokeWidth={2.3} /></span></a>)}
            <a href={waLink("Hello Al Kufah Hardware, ")} target="_blank" rel="noopener noreferrer" className="pill pill-lg pill-outline">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Buying guides ───────── */
export function Guides() {
  return (
    <section id="which-tool" aria-labelledby="guide-h" className="bg-white py-14 sm:py-20">
      <div className="wrap">
        <Head eyebrow="Buying guides" title="Which tool do you need?" id="guide-h" action={<a href="/find-your-tool/" className="pill pill-dark">Open the tool finder<span className="pill-dot"><Icon name="arrow" size={14} strokeWidth={2.3} /></span></a>} />
        <div className="overflow-hidden rounded-xl ring-1 ring-line">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead className="bg-chip text-[12px] font-semibold uppercase tracking-[0.12em] text-muted max-md:hidden">
              <tr><th className="px-5 py-3">Question</th><th className="px-5 py-3">Quick answer</th></tr>
            </thead>
            <tbody className="divide-y divide-line-soft">
              {guideRows.map((r) => (
                <tr key={r.q} className="max-md:block max-md:px-4 max-md:py-4">
                  <th scope="row" className="px-5 py-4 align-top font-semibold max-md:block max-md:p-0 md:w-[34%]">{r.q}</th>
                  <td className="px-5 py-4 text-ink-2 max-md:block max-md:p-0 max-md:pt-1">{r.a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ───────── Testimonials (real quotes only) ───────── */
/* Testimonial marquee (adapted from the supplied component): one slow row, pauses on hover */
function TestimonialMarquee({ speed = 90 }: { speed?: number }) {
  const items = [...testimonials, ...testimonials];
  const row = (hidden?: boolean) => (
    <ul
      aria-hidden={hidden ? true : undefined}
      className="tm-track flex min-w-full shrink-0 justify-start gap-4 pr-4 will-change-transform [backface-visibility:hidden]"
      style={{ ["--duration" as string]: `${speed}s` }}
    >
      {items.map((t, i) => (
        <li key={`${t.name}-${i}`} className="tm-card group relative flex h-auto w-[330px] max-w-[84vw] shrink-0 flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-line-soft">
          <div>
            <blockquote className="line-clamp-5 text-[15.5px] leading-relaxed text-ink-2">&ldquo;{t.quote}&rdquo;</blockquote>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-line-soft pt-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-[15px] font-bold text-accent">{t.name.charAt(0)}</span>
            <p className="min-w-0 text-[14px]"><span className="block truncate font-semibold">{t.name}</span></p>
          </div>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="tm-marquee mt-2" role="region" aria-label="Customer reviews">
      {row()}
      {row(true)}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="rev-h" className="home-canvas py-14 sm:py-20">
      <div className="wrap">
        <Head eyebrow="Customers" title="What customers say" id="rev-h" />
        <TestimonialMarquee speed={90} />
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-h" className="bg-white py-14 sm:py-20">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-2 text-accent">FAQ</p>
          <h2 id="faq-h" className="text-[clamp(26px,3vw,38px)] font-bold leading-[1.08] tracking-[-0.03em]">Questions we hear daily</h2>
          <p className="mt-3 text-[15.5px] text-muted">Not here? Send us a message.</p>
          <a href={waLink("Hello Al Kufah Hardware, I have a question: ")} target="_blank" rel="noopener noreferrer" className="pill pill-dark mt-5">Ask on WhatsApp<span className="pill-dot"><Icon name="chat" size={14} /></span></a>
        </div>
        <ul className="divide-y divide-line rounded-xl ring-1 ring-line lg:col-span-8">
          {faqs.map((f, i) => (
            <li key={f.q}>
              <h3>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16.5px] font-semibold">
                  {f.q}
                  <Icon name={open === i ? "minus" : "plus"} size={18} strokeWidth={2} className="shrink-0 text-accent" />
                </button>
              </h3>
              {open === i && <p className="px-5 pb-5 text-[15.5px] leading-relaxed text-ink-2">{f.a}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */
export function Footer() {
  return (
    <footer id="contact" className="footer-gradient mt-0">
      <div className="text-white">
        <div className="wrap flex flex-col items-start justify-between gap-6 py-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-[clamp(26px,3.2vw,40px)] font-bold leading-tight tracking-[-0.03em]">Need a tool quote today?</h2>
            <p className="mt-2 max-w-[520px] text-white/80">Send the model, size or a photo. We reply with price and stock the same working day.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href={waLink("Hello Al Kufah Hardware, I need a quote for: ")} target="_blank" rel="noopener noreferrer" className="pill pill-lg pill-white">WhatsApp us<span className="pill-dot"><Icon name="chat" size={15} /></span></a>
            <a href={`mailto:${company.email}`} className="pill pill-lg border border-white/40 text-white hover:bg-white/10">Email us</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 text-white">
        <div className="wrap grid grid-cols-2 gap-x-6 gap-y-9 py-10 sm:gap-10 sm:py-12 lg:grid-cols-4">
          <div className="col-span-2 lg:col-span-1">
            <span className="inline-block rounded-lg bg-white p-2.5"><img src="/logo.png" alt={company.name} width={220} height={54} className="h-8 w-auto" /></span>
            <p className="mt-4 text-[14.5px] leading-relaxed text-white/70">{company.street}<br />{company.area}</p>
            <a href={company.map} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[14.5px] font-semibold underline underline-offset-4">Open in Google Maps</a>
          </div>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/50">Ranges</p>
            <ul className="mt-3 space-y-2 text-[14.5px] text-white/80">
              <li><a href="#products" className="hover:text-white">Insize and Mitutoyo measuring tools</a></li>
              {comingSoon.slice(0, 4).map((c) => <li key={c.name} className="text-white/45">{c.name} (soon)</li>)}
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/50">Quick links</p>
            <ul className="mt-3 space-y-2 text-[14.5px] text-white/80">
              {[["/", "Home"], ["/products/", "Products"], ["/about/", "About"], ["/find-your-tool/", "Find your tool"], ["/faq/", "FAQ"], ["/contact/", "Contact"]].map(([h, l]) => <li key={h}><a href={h} className="hover:text-white">{l}</a></li>)}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/50">Contact</p>
            <ul className="mt-3 space-y-2 text-[14.5px] text-white/80 tabular-nums">
              <li><a href={tel(company.mobile)} className="hover:text-white">{company.mobile}</a> <span className="text-white/50">Mobile</span></li>
              <li><a href={tel(company.mobile2)} className="hover:text-white">{company.mobile2}</a> <span className="text-white/50">Mobile</span></li>
              <li><a href={tel(company.phone)} className="hover:text-white">{company.phone}</a> <span className="text-white/50">Telephone</span></li>
              <li><a href={tel(company.tel2)} className="hover:text-white">{company.tel2}</a> <span className="text-white/50">Telephone</span></li>
              <li className="break-all"><a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a></li>
              <li className="break-all"><a href={`mailto:${company.email2}`} className="hover:text-white">{company.email2}</a></li>
              <li>Fax {company.fax}</li>
            </ul>
          </div>
        </div>
        <p className="wrap border-t border-white/10 py-6 text-[13px] leading-relaxed text-white/55">
          © {new Date().getFullYear()} {company.name}.
        </p>
      </div>
    </footer>
  );
}
