"use client";
import { useEffect, useMemo, useState } from "react";
import { byId, company } from "@/lib/data";
import { asks, precisions, rank, readings, skips, tasks } from "@/lib/finder";
import { Icon } from "./Icons";
import { useStore, waLink } from "./store";


export function Finder() {
  const [task, setTask] = useState<string | null>(null);
  const [prec, setPrec] = useState<string | null>(null);
  const [read, setRead] = useState<string | null>(null);
  const [detail, setDetail] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const { open, add } = useStore();

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get("t"), p = q.get("p"), r = q.get("r"), d = q.get("d");
    if (t && tasks.some((x) => x.id === t)) { setTask(t); setStep(1); if (d) { setDetail(d); setStep(2); } if (p) setPrec(p); if (r) setRead(r); }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams();
    if (task) q.set("t", task);
    if (detail) q.set("d", detail);
    if (prec) q.set("p", prec);
    if (read) q.set("r", read);
    window.history.replaceState(null, "", q.toString() ? `?${q}` : window.location.pathname);
  }, [task, detail, prec, read, ready]);

  const t = tasks.find((x) => x.id === task);
  const ask = task ? asks[task] : undefined;
  const skip = (task && skips[task]) || {};
  const steps = ["use", "detail", ...(skip.prec ? [] : ["prec"]), ...(skip.read ? [] : ["read"])] as const;
  const LABEL: Record<string, string> = { use: "Use", detail: "Detail", prec: "Precision", read: "Reading" };
  const cur = steps[Math.min(step, steps.length - 1)];
  const goNext = (from: string) => { const i = steps.indexOf(from as (typeof steps)[number]); if (i < steps.length - 1) setStep(i + 1); };
  const ranked = useMemo(() => rank(task, skip.prec ? null : prec, skip.read ? null : read, detail), [task, prec, read, detail, skip.prec, skip.read]);
  const best = ranked.slice(0, 3);
  const more = ranked.slice(3);
  const reset = () => { setTask(null); setPrec(null); setRead(null); setDetail(null); setStep(0); };

  const summary = [t?.label, ask?.opts.find((x) => x.id === detail)?.label, precisions.find((x) => x.id === prec)?.label, readings.find((x) => x.id === read)?.label].filter(Boolean).join(", ");
  const msg = `Hello Al Kufah Hardware, I am looking for an Insize tool.\nMeasuring: ${t?.label ?? "not sure"}\nDetail: ${ask?.opts.find((x) => x.id === detail)?.label ?? "-"}\nPrecision: ${precisions.find((x) => x.id === prec)?.label ?? "-"}\nReading: ${readings.find((x) => x.id === read)?.label ?? "-"}\n${best[0] ? `Suggested: Insize ${byId(best[0].id).code} ${byId(best[0].id).name}` : ""}`;

  return (
    <main id="home" className="home-canvas pb-20">
      <div className="wrap pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-[13.5px] text-muted"><a href="/" className="hover:text-ink">Home</a> <span aria-hidden="true">/</span> <span className="text-ink-2">Find your tool</span></nav>
        <p className="eyebrow mb-2 text-accent">Tool finder</p>
        <h1 className="text-[clamp(30px,4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">Find the right Insize tool</h1>
        <p className="mt-3 max-w-[620px] text-[16.5px] leading-relaxed text-muted">First tell us what you need the tool for, then a couple of quick follow-ups. Your matches update after every answer, so you can change your mind at any step.</p>

        <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* Questions */}
          <section aria-label="Questions" className="rounded-2xl bg-white p-5 ring-1 ring-line-soft sm:p-7 lg:sticky lg:top-[88px]">
            <ol className="mb-6 flex gap-2" aria-label="Steps">
              {steps.map((k, i) => {
                const done = (k === "use" && task) || (k === "detail" && detail) || (k === "prec" && prec) || (k === "read" && read);
                return (
                  <li key={k} className="min-w-0 flex-1">
                    <button type="button" disabled={i > 0 && !task} onClick={() => setStep(i)} aria-current={cur === k || undefined} className="block w-full text-left disabled:opacity-50">
                      <span className={`block h-1 rounded-full transition-colors ${cur === k ? "bg-accent" : done ? "bg-accent/40" : "bg-line"}`} />
                      <span className={`mt-2 flex items-center gap-1.5 text-[12.5px] font-semibold ${cur === k ? "text-ink" : "text-muted"}`}>
                        <span className={`grid size-5 shrink-0 place-items-center rounded-full text-[11px] ${done ? "bg-accent text-white" : "bg-chip"}`}>{done ? <Icon name="check" size={11} strokeWidth={3} /> : i + 1}</span>
                        <span className="truncate">{LABEL[k]}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {cur === "use" && (
              <fieldset>
                <legend className="text-[21px] font-semibold tracking-[-0.02em]">What do you need the tool for?</legend>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {tasks.map((x) => {
                    const img = byId(x.picks[0].id).img;
                    const on = task === x.id;
                    return (
                      <button key={x.id} type="button" aria-pressed={on} onClick={() => { if (x.id !== task) setDetail(null); setTask(x.id); setStep(1); }} className={`flex items-center gap-3 rounded-xl p-2.5 text-left ring-1 transition ${on ? "bg-accent-soft ring-accent" : "bg-white ring-line hover:bg-chip"}`}>
                        <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-[#F3F4F1] p-1">{img && <img src={img} alt="" className="size-full object-contain mix-blend-multiply" />}</span>
                        <span className="min-w-0"><span className="block text-[14.5px] font-semibold leading-snug">{x.label}</span><span className="block text-[12.5px] leading-snug text-muted">{x.hint}</span></span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {cur === "detail" && ask && (
              <fieldset>
                <legend className="text-[21px] font-semibold tracking-[-0.02em]">{ask.q}</legend>
                <div className="mt-4 grid gap-2">
                  {ask.opts.map((x) => (
                    <Choice key={x.id} on={detail === x.id} label={x.label} sub={x.sub} onClick={() => { setDetail(x.id); goNext("detail"); }} />
                  ))}
                </div>
              </fieldset>
            )}

            {cur === "prec" && (
              <fieldset>
                <legend className="text-[21px] font-semibold tracking-[-0.02em]">How precise must it be?</legend>
                <div className="mt-4 grid gap-2">
                  {precisions.map((x) => (
                    <Choice key={x.id} on={prec === x.id} label={x.label} sub={x.sub} onClick={() => { setPrec(x.id); goNext("prec"); }} />
                  ))}
                </div>
              </fieldset>
            )}

            {cur === "read" && (
              <fieldset>
                <legend className="text-[21px] font-semibold tracking-[-0.02em]">How do you like to read it?</legend>
                <div className="mt-4 grid gap-2">
                  {readings.map((x) => (
                    <Choice key={x.id} on={read === x.id} label={x.label} sub={x.sub} onClick={() => setRead(x.id)} />
                  ))}
                </div>
              </fieldset>
            )}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-line-soft pt-4">
              <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="pill pill-outline disabled:opacity-40">Back</button>
              <button type="button" onClick={reset} className="text-[14px] font-semibold text-muted underline underline-offset-4 hover:text-ink">Start over</button>
            </div>
          </section>

          {/* Live results */}
          <section aria-label="Your matches" aria-live="polite">
            {!t ? (
              <div className="grid min-h-[320px] place-items-center rounded-2xl border border-dashed border-line bg-white/60 p-8 text-center">
                <div>
                  <p className="text-[18px] font-semibold">Your matches will show here</p>
                  <p className="mx-auto mt-1 max-w-[340px] text-[15px] text-muted">Choose what you measure to see the right tools straight away.</p>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Your matches</h2>
                  <p className="text-[13.5px] text-muted">{summary}</p>
                </div>
                <ul className="grid grid-cols-1 gap-3">
                  {best.map((r, i) => {
                    const p = byId(r.id);
                    const needSize = !!p.sizes?.length;
                    return (
                      <li key={r.id} className={`grid grid-cols-[92px_minmax(0,1fr)] gap-3 rounded-2xl bg-white p-3 ring-1 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4 sm:p-4 ${i === 0 ? "ring-2 ring-accent" : "ring-line-soft"}`}>
                        <button type="button" onClick={() => open(p.id)} aria-label={`View ${p.name}`} className="relative grid aspect-square w-full place-items-center self-start rounded-xl bg-[#F3F4F1] p-1.5 sm:p-2">
                          {p.img && <img src={p.img} alt={`Insize ${p.code} ${p.name}`} className="size-full object-contain mix-blend-multiply" />}
                          {i === 0 && <span className="absolute left-1 top-1 rounded bg-accent px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white sm:left-2 sm:top-2 sm:rounded-md sm:px-2 sm:text-[11px]">Best match</span>}
                        </button>
                        <div className="flex min-w-0 flex-col">
                          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Insize {p.code}</p>
                          <h3 className="text-[16px] font-semibold leading-snug tracking-[-0.01em] sm:text-[18px]">{p.name}</h3>
                          <p className="mt-1 text-[14px] leading-snug text-ink-2 sm:mt-1.5 sm:text-[15px] sm:leading-relaxed">{r.why}</p>
                          <ul className="mt-2 flex flex-wrap gap-1.5">{r.tags.map((x) => <li key={x} className="rounded-md bg-chip px-2 py-0.5 text-[12px] font-medium text-ink-2">{x}</li>)}</ul>
                          {p.sizes && <p className="mt-2 text-[13px] text-muted">Sizes: {p.sizes.slice(0, 3).map((s) => s.split(" (")[0]).join(", ")}{p.sizes.length > 3 ? " and more" : ""}</p>}
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button type="button" onClick={() => (needSize ? open(p.id) : add(p.id, "", 1))} className="liquid inline-flex h-10 items-center gap-1.5 rounded-lg bg-ink px-3 text-[14px] sm:h-11 sm:gap-2 sm:px-4 sm:text-[14.5px] font-semibold text-white transition hover:bg-accent">
                              <Icon name="plus" size={16} strokeWidth={2.2} />{needSize ? "Choose size" : "Add to quote"}
                            </button>
                            <button type="button" onClick={() => open(p.id)} className="inline-flex h-10 items-center rounded-lg px-3 text-[14px] font-semibold ring-1 sm:h-11 sm:px-4 sm:text-[14.5px] ring-line transition hover:bg-chip">Details</button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {t.pairs && (
                  <div className="mt-3 rounded-2xl bg-accent-soft p-4">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">You will also need</p>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                      {t.pairs.map((x) => {
                        const p = byId(x.id);
                        return (
                          <li key={x.id}>
                            <button type="button" onClick={() => open(p.id)} className="flex w-full items-center gap-3 rounded-xl bg-white p-2.5 text-left ring-1 ring-line-soft hover:ring-accent">
                              <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-[#F3F4F1] p-1">{p.img && <img src={p.img} alt="" className="size-full object-contain mix-blend-multiply" />}</span>
                              <span className="min-w-0"><span className="block text-[14.5px] font-semibold">{p.name}</span><span className="block text-[12.5px] leading-snug text-muted">{x.why}</span></span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {more.length > 0 && (
                  <details className="mt-3 rounded-2xl bg-white ring-1 ring-line-soft">
                    <summary className="cursor-pointer list-none px-4 py-3.5 text-[15px] font-semibold">More options ({more.length})</summary>
                    <ul className="grid gap-2 px-4 pb-4">
                      {more.map((r) => {
                        const p = byId(r.id);
                        return (
                          <li key={r.id}>
                            <button type="button" onClick={() => open(p.id)} className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-chip">
                              <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-[#F3F4F1] p-1">{p.img && <img src={p.img} alt="" className="size-full object-contain mix-blend-multiply" />}</span>
                              <span className="min-w-0"><span className="block text-[14.5px] font-semibold">{p.name}</span><span className="block text-[12.5px] leading-snug text-muted">{r.why}</span></span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                )}

                <div className="footer-gradient mt-3 flex flex-col items-start justify-between gap-4 rounded-2xl p-5 text-white sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[18px] font-semibold">Not sure? Ask an expert</p>
                    <p className="text-[14.5px] text-white/80">We send your choices to our team on WhatsApp and reply the same working day.</p>
                  </div>
                  <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="pill pill-lg pill-white shrink-0">WhatsApp us<span className="pill-dot"><Icon name="chat" size={15} /></span></a>
                </div>
                <p className="mt-3 text-[13px] text-muted">Suggestions only. Check the size range and tolerance against your drawing. Call {company.phone} if you want a second opinion.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

function Choice({ on, label, sub, onClick }: { on: boolean; label: string; sub: string; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left ring-1 transition ${on ? "bg-accent-soft ring-accent" : "bg-white ring-line hover:bg-chip"}`}>
      <span><span className="block text-[16px] font-semibold">{label}</span><span className="block text-[13.5px] text-muted">{sub}</span></span>
      <span className={`grid size-6 shrink-0 place-items-center rounded-full ${on ? "bg-accent text-white" : "ring-1 ring-line"}`}>{on && <Icon name="check" size={13} strokeWidth={3} />}</span>
    </button>
  );
}
