"use client";
import { SendButton } from "./send-button";
import { useMemo, useState } from "react";
import { byId, company, products, tel, waTo } from "@/lib/data";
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

export function ProductsPage() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return products;
    return products.filter((p) => `${p.name} ${p.code} ${p.short}`.toLowerCase().includes(t));
  }, [q]);
  return (
    <main>
      <PageTop crumb="Products" title="Insize products" text="Genuine Insize measuring tools from our Sharjah shop. Add what you need to your quote list and we reply with price and stock the same working day." />
      <section className="home-canvas pb-16 sm:pb-24">
        <div className="wrap">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <label className="relative block w-full sm:w-[320px]">
              <span className="sr-only">Filter products</span>
              <Icon name="search" size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter Insize products" className="h-11 w-full rounded-lg border border-line bg-white pl-10 pr-3 text-[15px] outline-none focus:border-ink" />
            </label>
            <div className="flex items-center gap-3 text-[14px] text-muted">
              <span>{list.length} product{list.length === 1 ? "" : "s"}</span>
              <a href="/find-your-tool/" className="font-semibold text-accent underline-offset-4 hover:underline">Not sure? Find your tool</a>
            </div>
          </div>
          {list.length === 0 ? (
            <p className="rounded-2xl bg-white p-8 text-center text-ink-2 ring-1 ring-line-soft">Nothing under that name. <a className="font-semibold text-accent hover:underline" href={waLink(`Hello Al Kufah Hardware, do you have: ${q}`)} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {list.map((p) => (<li key={p.id} className="flex"><div className="flex w-full"><ProductCard p={p} /></div></li>))}
            </ul>
          )}
        </div>
      </section>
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
            <p className="text-[17px] leading-relaxed text-ink-2">Our customers send a model number, a size, a drawing or a photo of the worn tool, and we match it and come back with price and stock. Insize measuring tools are on this site now, and more ranges are being added.</p>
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
            {[["Quotes", "Same working day"], ["Delivery", "Free over AED 500 across the UAE"], ["Brand online now", "Insize"], ["More brands", "Adding soon"]].map(([k, v]) => (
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
                        <a href={`/products/${p.id}/`} className="grid size-[72px] shrink-0 place-items-center rounded-lg bg-[#F3F4F1] p-1.5 ring-1 ring-line-soft">{p.img && <img src={p.img} alt="" className="size-full object-contain mix-blend-multiply" />}</a>
                        <div className="min-w-0 flex-1 basis-[200px]">
                          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted">Insize</p>
                          <a href={`/products/${p.id}/`} className="block font-semibold leading-snug hover:text-accent">{p.name}</a>
                          <p className="text-[13px] text-muted">Model {p.code}{l.size ? `, ${l.size}` : ""}</p>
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
