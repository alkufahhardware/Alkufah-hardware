import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { brandName, brandVars, categories, company, products, byId } from "@/lib/data";
import { Shell } from "@/components/shell";
import { Icon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { Gallery, QuoteBox, SizeProvider } from "@/components/product-page";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return products.map((p) => ({ id: p.id })); }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = products.find((x) => x.id === id);
  if (!p) return {};
  const bn = brandName(p);
  return {
    title: `${bn} ${p.code} ${p.name} | Al Kufah Hardware, Sharjah`,
    description: p.brand
      ? `${p.short} Ask Al Kufah Hardware, Industrial Area 2, Sharjah, for price and stock. Same-day quotes.`
      : `${p.short} Authorized Insize dealer in the UAE. Same-day quotes from Industrial Area 2, Sharjah.`,
    alternates: { canonical: `/products/${p.id}/` },
    openGraph: { title: `${bn} ${p.name}`, images: p.img ? [p.img] : undefined },
  };
}

export default async function ProductPage({ params }: Params) {
  const { id } = await params;
  const p = products.find((x) => x.id === id);
  if (!p) notFound();
  const cat = categories.find((c) => c.id === p.cat);
  const bn = brandName(p);
  const bid = p.brand ?? "insize";
  const isMit = p.brand === "mitutoyo";
  const rank = (x: (typeof products)[number]) => (x.cat === p.cat ? 0 : 2) + ((x.brand ?? "insize") === bid ? 0 : 1);
  const rel = products.filter((x) => x.id !== p.id).sort((a, b) => rank(a) - rank(b)).slice(0, 4);
  const lead = (s: string): [string | null, string] => { const i = s.indexOf(": "); return i > 0 && i < 60 ? [s.slice(0, i), s.slice(i + 2)] : [null, s]; };
  const headline = (p.specs ?? []).slice(0, 4);
  const url = `https://alkufahhardware.com/products/${p.id}/`;
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: `${bn} ${p.name}`, description: p.short, brand: { "@type": "Brand", name: bn }, ...(p.code ? { sku: p.code } : {}), url,
    ...(p.img ? { image: `https://alkufahhardware.com${p.img}` } : {}), ...(cat ? { category: cat.name } : {}),
    offers: { "@type": "Offer", url, itemCondition: "https://schema.org/NewCondition", seller: { "@type": "Organization", name: company.name } },
  };
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <main style={brandVars(p) as CSSProperties}>
        <div className="wrap pt-6">
          <nav aria-label="Breadcrumb" className="text-[13.5px] text-muted">
            <a href="/" className="hover:text-ink">Home</a> <span aria-hidden="true">/</span> <a href="/products/" className="hover:text-ink">Products</a> <span aria-hidden="true">/</span> <span className="text-ink-2">{p.name}</span>
          </nav>
        </div>

        <section className="pb-16 pt-6">
          <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
            <Gallery src={p.img} extra={p.imgs} name={`${bn} ${p.code} ${p.name}`} />
            <SizeProvider>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <a href={`/brands/${bid}/`} className="eyebrow self-start text-accent hover:underline">{bn}</a>
                  <h1 className="text-[clamp(26px,3vw,38px)] font-bold leading-[1.12] tracking-[-0.02em]">{p.name}</h1>
                  <p className="text-base leading-relaxed text-muted">{p.short}</p>
                  <span className="text-sm font-medium text-ink-2">{p.code ? `Model ${p.code}` : ""}{p.code && cat ? " · " : ""}{cat ? cat.name : ""}</span>
                </div>

                {headline.length > 0 && (
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-line-soft sm:p-5">
                    <dl className="grid grid-cols-2 gap-x-5 gap-y-3">
                      {headline.map(([k, v]) => (
                        <div key={k} className="flex min-w-0 flex-col gap-0.5">
                          <dt className="truncate text-[12px] font-medium uppercase tracking-[0.06em] text-muted">{k}</dt>
                          <dd className="text-[15px] font-semibold leading-snug text-ink">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <a href="#specifications" className="nudge-host mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      All specifications <Icon name="arrow" size={14} strokeWidth={2.2} className="nudge rotate-90" />
                    </a>
                  </div>
                )}

                <QuoteBox p={p} />

                <ul className="flex flex-col gap-3.5 text-sm text-ink-2">
                  <li className="flex items-start gap-3"><Icon name="truck" size={20} className="shrink-0 text-ink" /><span><strong className="font-semibold text-ink">Delivery across the UAE.</strong> Free over AED 500.</span></li>
                  {p.brand === "volkel"
                    ? <li className="flex items-start gap-3"><Icon name="shield" size={20} className="shrink-0 text-ink" /><span><strong className="font-semibold text-ink">Völkel, made in Germany.</strong> Ask us for the price and stock of the size you need.</span></li>
                    : isMit
                    ? <li className="flex items-start gap-3"><Icon name="shield" size={20} className="shrink-0 text-ink" /><span><strong className="font-semibold text-ink">Mitutoyo, made in Japan.</strong> Ask us for the price and stock of this model.</span></li>
                    : <li className="flex items-start gap-3"><Icon name="shield" size={20} className="shrink-0 text-ink" /><span><strong className="font-semibold text-ink">Genuine Insize.</strong> Supplied by an authorized Insize dealer in the UAE.</span></li>}
                  <li className="flex items-start gap-3"><Icon name="clock" size={20} className="shrink-0 text-ink" /><span><strong className="font-semibold text-ink">Same-day quote.</strong> Send your list before noon and we reply the same working day.</span></li>
                </ul>
              </div>
            </SizeProvider>
          </div>
        </section>

        <section className="border-y border-line bg-white py-14">
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="flex min-w-0 flex-col gap-12">
              {p.about && p.about.length > 0 && (
                <div>
                  <h2 className="mb-5 text-2xl font-bold tracking-[-0.02em]">About this tool</h2>
                  <div className="space-y-4 text-[16px] leading-relaxed text-ink-2">{p.about.map((t) => <p key={t}>{t}</p>)}</div>
                </div>
              )}
              {p.features && p.features.length > 0 && (
                <div>
                  <h2 className="mb-5 text-2xl font-bold tracking-[-0.02em]">Key features</h2>
                  <ul className="list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-ink-2 marker:text-accent">
                    {p.features.map((f) => { const [h, t] = lead(f); return <li key={f}>{h ? <><strong className="font-semibold text-ink">{h}.</strong> {t}</> : t}</li>; })}
                  </ul>
                </div>
              )}
              {p.specs && p.specs.length > 0 && (
                <div id="specifications" className="scroll-mt-32">
                  <h2 className="mb-5 text-2xl font-bold tracking-[-0.02em]">Specifications</h2>
                  <dl className="divide-y divide-line-soft overflow-hidden rounded-xl ring-1 ring-line">
                    {p.specs.map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 px-4 py-3 text-[15px] odd:bg-chip/60"><dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
                    ))}
                  </dl>
                </div>
              )}
              {p.uses && p.uses.length > 0 && (
                <div>
                  <h2 className="mb-5 text-2xl font-bold tracking-[-0.02em]">Where it is used</h2>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {p.uses.map(([h, t]) => (
                      <li key={h + t} className="flex gap-3 rounded-xl bg-chip px-4 py-3.5 text-[15px] leading-relaxed text-ink-2"><span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent" /><span>{h && <strong className="block font-semibold text-ink">{h}</strong>}{t}</span></li>
                    ))}
                  </ul>
                </div>
              )}
              {p.sizeGroups && (
                <div>
                  <h2 className="mb-5 text-2xl font-bold tracking-[-0.02em]">Available thread types and sizes</h2>
                  <div className="flex flex-col gap-5">
                    {p.sizeGroups.map((g) => (
                      <div key={g.label}>
                        <h3 className="mb-2 text-[15px] font-bold">{g.label} <span className="font-normal text-muted">· {g.sizes.length} sizes</span></h3>
                        <ul className="flex flex-wrap gap-1.5">{g.sizes.map((x) => <li key={x} className="rounded-lg bg-chip px-3 py-1.5 text-[14px]">{x}</li>)}</ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {p.sizes && p.sizes.length > 0 && (
                <div>
                  <h2 className="mb-5 text-2xl font-bold tracking-[-0.02em]">Available sizes</h2>
                  <ul className="grid gap-2 sm:grid-cols-2">{p.sizes.map((s) => <li key={s} className="rounded-lg bg-chip px-3.5 py-2.5 text-[15px]">{s}</li>)}</ul>
                </div>
              )}
            </div>
            <aside className="flex flex-col gap-3 self-start rounded-2xl border border-line-soft bg-[#F8F8F6] p-6 lg:sticky lg:top-[100px]">
              <span className="text-base font-semibold">Need help choosing?</span>
              <span className="text-sm leading-relaxed text-muted">Tell us the job and we will suggest the right model and accessories.</span>
              <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hello Al Kufah Hardware, I need advice about: ${bn} ${p.code} ${p.name}`)}`} target="_blank" rel="noopener noreferrer" className="nudge-host inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-accent">
                Talk to an expert <Icon name="arrow" size={15} strokeWidth={2.2} className="nudge" />
              </a>
              <div className="mt-2 flex flex-col gap-2.5 border-t border-line-soft pt-4">
                <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">More from {bn}</span>
                <a href={`/brands/${bid}/`} className="text-sm font-semibold leading-snug text-ink hover:text-accent">See all {bn} products</a>
                {!isMit && <a href="/find-your-tool/" className="text-sm font-semibold leading-snug text-ink hover:text-accent">Find the right Insize tool in a few questions</a>}
              </div>
            </aside>
          </div>
        </section>

        {rel.length > 0 && (
          <section className="home-canvas py-16">
            <div className="wrap">
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-[clamp(24px,2.6vw,32px)] font-bold tracking-[-0.02em]">You may also need</h2>
                <a href="/products/" className="nudge-host inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent">All products <Icon name="arrow" size={15} strokeWidth={2.2} className="nudge" /></a>
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {rel.map((r) => <li key={r.id} className="flex"><div className="flex w-full"><ProductCard p={r} /></div></li>)}
              </ul>
            </div>
          </section>
        )}
      </main>
    </Shell>
  );
}
