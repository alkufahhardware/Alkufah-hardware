"use client";
import { useEffect, useRef, useState } from "react";

/* First-visit splash. Logo settles in with a wipe, an uneven progress bar fills,
   then the whole stage blurs out. Shown once per browser session. */
const DURATION = 2600; // ms for the bar to reach 100%
const HOLD = 750; // beat on "Welcome" after 100%
const EXIT = 900; // curtain lifts away

export function Loader() {
  const [gone, setGone] = useState(false);
  const [done, setDone] = useState(false);
  const [exit, setExit] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    let t2: ReturnType<typeof setTimeout>, t3: ReturnType<typeof setTimeout>;
    let loaded = document.readyState === "complete";
    const onLoad = () => { loaded = true; };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });
    const t0 = performance.now();
    const set = (p: number) => {
      const v = Math.min(100, Math.round(p * 100));
      if (bar.current) bar.current.style.width = v + "%";
      if (pct.current) pct.current.textContent = v + "%";
    };
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / DURATION);
      // quick start, hesitation, confident finish
      let p = t < 0.55 ? 1.55 * t - 0.55 * t * t : 0.715 + 0.285 * Math.pow((t - 0.55) / 0.45, 1.7);
      if (!loaded && now - t0 < 6000) p = Math.min(p, 0.92); // hold near the end until the page has loaded
      set(p);
      if (t < 1 || (!loaded && now - t0 < 6000)) { raf = requestAnimationFrame(tick); return; }
      set(1);
      setDone(true);
      try { sessionStorage.setItem("ak-seen", "1"); } catch {}
      t2 = setTimeout(() => { setExit(true); t3 = setTimeout(() => setGone(true), EXIT + 60); }, HOLD);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); clearTimeout(t2); clearTimeout(t3); window.removeEventListener("load", onLoad); };
  }, []);

  if (gone) return null;
  return (
    <div className={`ak-loader ${done ? "ak-loader-done" : ""} ${exit ? "ak-loader-out" : ""}`} role="status" aria-live="polite" aria-label="Loading Al Kufah Hardware">
      <div className="ak-pool ak-pool-a" aria-hidden="true" />
      <div className="ak-pool ak-pool-b" aria-hidden="true" />
      <div className="ak-vignette" aria-hidden="true" />
      <div className="ak-stage">
        <div className="ak-logo-wrap">
          <div className="ak-logo-wipe">
            <img src="/loader-logo.png" alt="Al Kufah Hardware Trdg. L.L.C" width={1000} height={334} />
            <span className="ak-sheen-clip" aria-hidden="true"><span className="ak-sheen" /></span>
          </div>
        </div>
        <div className="ak-meta">
          <div className="ak-track"><div ref={bar} className="ak-fill" /></div>
          <div className="ak-readout">
            <span className="ak-word"><span className="ak-w1">Loading</span><span className="ak-w2">Welcome</span></span>
            <span className="ak-sep" />
            <span ref={pct} className="ak-pct">0%</span>
          </div>
        </div>
      </div>
      <span className="ak-edge" aria-hidden="true" />
      <span className="ak-foot">Al Kufah Hardware Trdg. L.L.C</span>
    </div>
  );
}
