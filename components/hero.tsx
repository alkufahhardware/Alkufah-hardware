"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { brandVars, heroSlides, site } from "@/lib/data";
import { Icon } from "./Icons";
import { waLink } from "./store";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const SECONDS = 6.5;

/**
 * Home hero: one full-width banner per product range, products on the right,
 * fading to white behind the text on the left. Moves on its own; arrows, dots, keyboard and swipe also work.
 */
export function Hero() {
  const slides = heroSlides;
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const s = slides[index];
  const go = useCallback((i: number) => setIndex(((i % n) + n) % n), [n]);

  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(index + 1), SECONDS * 1000);
    return () => window.clearTimeout(t);
  }, [index, hold, go]);

  const [ready, setReady] = useState(false);
  const [seen, setSeen] = useState<number[]>([0]);
  useEffect(() => {
    const on = () => setReady(true);
    if (document.readyState === "complete") { const t = window.setTimeout(on, 600); return () => window.clearTimeout(t); }
    window.addEventListener("load", on, { once: true });
    return () => window.removeEventListener("load", on);
  }, []);
  useEffect(() => setSeen((v) => (v.includes(index) ? v : [...v, index])), [index]);
  const wanted = (i: number) => seen.includes(i) || (ready && i === (index + 1) % n);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      className="relative isolate w-full overflow-clip bg-white text-ink lg:h-[clamp(460px,42vw,700px)]"
      style={s.brand === "mitutoyo" || s.brand === "volkel" || s.brand === "edgehoge" ? (brandVars({ brand: s.brand }) as CSSProperties) : undefined}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(index + 1); if (e.key === "ArrowLeft") go(index - 1); }}
      onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; setHold(true); }}
      onTouchEnd={(e) => {
        const t = touch.current; touch.current = null; setHold(false);
        if (!t) return;
        const dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((x, i) =>
        x.soon ? (
          <div key={x.label} aria-hidden="true" className={`absolute inset-x-0 top-0 -z-20 flex h-[80vw] items-center justify-center bg-white transition-opacity duration-700 sm:h-[62.5vw] lg:inset-0 lg:h-full lg:justify-end lg:pr-[6vw] ${i === index ? "opacity-100" : "opacity-0"}`}>
            <div className="grid aspect-[4/3] w-[62%] place-items-center rounded-3xl border-2 border-dashed border-line bg-chip/60 text-center text-[clamp(18px,2.4vw,34px)] font-bold tracking-[-0.02em] text-muted lg:w-[44%]">Adding soon</div>
          </div>
        ) : !wanted(i) ? null : (
          <picture key={x.image}>
            {x.mobile && <source media="(max-width: 1023px)" srcSet={x.mobile} />}
          <img
            src={x.image}
            alt={i === index ? `${x.name} from Al Kufah Hardware` : ""}
            aria-hidden={i !== index}
            width={1800}
            height={1200}
            fetchPriority={i === 0 ? "high" : "low"}
            decoding="async"
            className={`absolute inset-x-0 top-0 -z-20 h-[80vw] w-full object-contain [object-position:50%_50%] transition-opacity duration-700 ease-out sm:h-[62.5vw] lg:inset-0 lg:h-full lg:[object-position:86%_50%] ${i === index ? "opacity-100" : "opacity-0"}`}
          />
          </picture>
        ),
      )}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[80vw] bg-[linear-gradient(180deg,rgba(255,255,255,0)_72%,#fff_100%)] sm:h-[62.5vw] lg:hidden" />
      <span aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 hidden w-[46%] bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.78)_45%,rgba(255,255,255,0)_100%)] lg:block" />

      <div className="wrap relative flex h-full flex-col pb-20 pt-[calc(80vw-18px)] sm:pt-[calc(62.5vw-16px)] lg:justify-center lg:pb-14 lg:pt-8">
        <div className="grid lg:max-w-[min(540px,40vw)]">
          {slides.map((x, i) => (i === index ? null : <SlideText key={`g${i}`} s={x} ghost />))}
          <SlideText key={`t${index}`} s={s} />
        </div>

        <div className="absolute inset-x-0 bottom-5 sm:bottom-6">
          <div className="wrap flex items-center justify-between gap-4">
            <ol className="flex items-center gap-1.5" aria-label="Slides">
              {slides.map((x, i) => (
                <li key={x.image}>
                  <button type="button" onClick={() => go(i)} aria-label={`Slide ${i + 1}: ${x.name}`} aria-current={i === index || undefined} className="group grid h-6 place-items-center">
                    <span className={`relative block h-1 overflow-hidden rounded-full transition-all duration-500 ${i === index ? "w-10 bg-ink/15" : "w-4 bg-ink/20 group-hover:bg-ink/40"}`}>
                      {i === index && !hold && <span key={`p-${index}`} className="be-timer absolute inset-0 origin-left bg-accent" style={{ animationDuration: `${SECONDS * 1000}ms` }} />}
                      {i === index && hold && <span className="absolute inset-0 bg-accent" />}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="flex items-center gap-2">
              <span className="mr-1 hidden rounded-md bg-white/90 px-2 py-1 text-[13px] font-semibold tabular-nums text-muted sm:block">
                {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="hidden size-10 place-items-center rounded-lg bg-white text-ink ring-1 ring-line transition hover:bg-ink hover:text-white hover:ring-ink sm:grid">
                <Icon name="arrow" size={16} strokeWidth={2.2} className="rotate-180" />
              </button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="hidden size-10 place-items-center rounded-lg bg-white text-ink ring-1 ring-line transition hover:bg-ink hover:text-white hover:ring-ink sm:grid">
                <Icon name="arrow" size={16} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SlideText({ s, ghost = false }: { s: (typeof heroSlides)[number]; ghost?: boolean }) {
  const anim = ghost ? "" : "be-in";
  return (
    <div aria-hidden={ghost || undefined} className={`flex flex-col gap-4 pb-2 [grid-area:1/1] sm:gap-5 lg:pb-0 ${ghost ? "invisible" : ""}`}>
      <span className={`${anim} inline-flex w-fit items-center gap-2 rounded-md bg-chip px-3 py-1.5 text-[12.5px] font-semibold text-ink-2`} style={d(0)}>
        <span className="size-1.5 rounded-full bg-accent" />
        {s.label}
      </span>
      {ghost ? (
        <p className="text-[clamp(32px,3.9vw,56px)] font-bold leading-[1.04] tracking-[-0.035em]"><span className="block">{s.title1}</span><span className="block">{s.title2}</span></p>
      ) : (
        <h1 id="hero-title" className={`${anim} text-[clamp(32px,3.9vw,56px)] font-bold leading-[1.04] tracking-[-0.035em]`} style={d(0.08)}>
          <span className="block">{s.title1}</span>
          <span className="block text-accent">{s.title2}</span>
        </h1>
      )}
      <p className={`${anim} max-w-[500px] text-[15px] leading-relaxed text-muted sm:text-[17px]`} style={d(0.16)}>{s.text}</p>
      <div className={`${anim} flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5`} style={d(0.24)}>
        <a href={waLink(`Hello Al Kufah Hardware, I would like a quote for ${s.name}:`)} target="_blank" rel="noopener noreferrer" tabIndex={ghost ? -1 : undefined} className="pill pill-lg fx justify-between bg-accent text-white hover:brightness-110 max-sm:w-full">
          <span>Get a quote<span className="sr-only"> for {s.name} on WhatsApp</span></span>
          <span className="pill-dot bg-white text-accent"><Icon name="arrow" size={15} strokeWidth={2.4} /></span>
        </a>
        {s.pid ? (
          <a href={s.brand ? `/brands/${s.brand}/` : "#products"} tabIndex={ghost ? -1 : undefined} className="pill pill-lg justify-center bg-white text-ink ring-1 ring-line transition hover:bg-chip hover:ring-ink/25 max-sm:w-full">
            Explore {s.name}
          </a>
        ) : null}
      </div>
      <a href={site.phoneHref} tabIndex={ghost ? -1 : undefined} className={`${anim} hidden w-fit items-center gap-2 text-[14px] font-semibold text-muted hover:text-ink sm:inline-flex`} style={d(0.3)}>
        <Icon name="phone" size={15} />
        Or call {site.phone}
      </a>
    </div>
  );
}
