"use client";
import { useEffect, useRef, useState } from "react";

/* Animated "send" button: the quote sheet folds into a WhatsApp bubble or an envelope and flies off. */
const WA_STAGE = (
  <span className="fw-stage" aria-hidden="true">
<svg className="fw-trail" viewBox="0 0 22 16"><rect x="6" y="2" width="16" height="1.6" rx=".8" fill="rgba(255,255,255,.45)" /><rect x="0" y="7.2" width="18" height="1.6" rx=".8" fill="rgba(255,255,255,.3)" /><rect x="8" y="12.4" width="14" height="1.6" rx=".8" fill="rgba(255,255,255,.45)" /></svg>
<svg className="fw-bubble" viewBox="0 0 38 28"><path d="M8 0h22a8 8 0 0 1 8 8v6a8 8 0 0 1-8 8H15l-9 6 2-6.2A8 8 0 0 1 0 14V8a8 8 0 0 1 8-8z" style={{ fill: "var(--fwa)" }} /></svg>
<svg className="fw-sheet" viewBox="0 0 22 28">
<rect x=".5" y=".5" width="21" height="27" rx="2.5" fill="#f7f9fb" />
<rect x="3.5" y="3.5" width="8" height="2.6" rx="1.3" style={{ fill: "var(--fwa)" }} />
<rect x="14" y="3.5" width="4.5" height="2.6" rx="1.3" fill="#c9d3da" />
<rect className="fw-ln l1" x="3.5" y="9.5" width="15" height="1.6" rx=".8" fill="#b4c0c8" />
<rect className="fw-ln l2" x="3.5" y="12.8" width="11" height="1.6" rx=".8" fill="#b4c0c8" />
<rect className="fw-ln l3" x="3.5" y="16.1" width="13" height="1.6" rx=".8" fill="#b4c0c8" />
<rect x="3.5" y="19.6" width="15" height=".8" fill="#dbe3e8" />
<rect className="fw-tot" x="10" y="22" width="8.5" height="2.8" rx="1.4" fill="#1f2a31" />
</svg>
<svg className="fw-ticks" viewBox="0 0 11 7"><path d="M.8 3.6l2.2 2.2L7.6 1" fill="none" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /><path className="t2" d="M5 5.8L9.8 1" fill="none" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
</span>
);
const EM_STAGE = (
  <span className="fw-stage" aria-hidden="true">
<svg className="fw-trail" viewBox="0 0 22 16" style={{ left: 76, top: 24 }}><rect x="6" y="2" width="16" height="1.6" rx=".8" fill="rgba(255,255,255,.45)" /><rect x="0" y="7.2" width="18" height="1.6" rx=".8" fill="rgba(255,255,255,.3)" /><rect x="8" y="12.4" width="14" height="1.6" rx=".8" fill="rgba(255,255,255,.45)" /></svg>
<svg className="fw-envback" viewBox="0 0 30 20"><rect width="30" height="20" rx="2.5" fill="#2f6ea8" /></svg>
<svg className="fw-sheet" viewBox="0 0 22 28">
<rect x=".5" y=".5" width="21" height="27" rx="2.5" fill="#f7f9fb" />
<rect x="3.5" y="3.5" width="8" height="2.6" rx="1.3" style={{ fill: "var(--fwa)" }} />
<rect x="14" y="3.5" width="4.5" height="2.6" rx="1.3" fill="#c9d3da" />
<rect className="fw-ln l1" x="3.5" y="9.5" width="15" height="1.6" rx=".8" fill="#b4c0c8" />
<rect className="fw-ln l2" x="3.5" y="12.8" width="11" height="1.6" rx=".8" fill="#b4c0c8" />
<rect className="fw-ln l3" x="3.5" y="16.1" width="13" height="1.6" rx=".8" fill="#b4c0c8" />
<rect x="3.5" y="19.6" width="15" height=".8" fill="#dbe3e8" />
<rect className="fw-tot" x="10" y="22" width="8.5" height="2.8" rx="1.4" fill="#1f2a31" />
</svg>
<svg className="fw-envfront" viewBox="0 0 30 20"><path d="M0 6l15 8 15-8v11.5A2.5 2.5 0 0 1 27.5 20h-25A2.5 2.5 0 0 1 0 17.5z" fill="#e6f2ff" /><path d="M0 6l15 8 15-8" fill="none" stroke="#b9d6f2" strokeWidth=".8" /></svg>
<svg className="fw-flap" viewBox="0 0 30 11"><path d="M1 0h28L16.4 10.2a2.2 2.2 0 0 1-2.8 0z" style={{ fill: "var(--fwa)" }} /></svg>
</span>
);

export function SendButton({ kind, label, doneLabel, disabled, solid, onSend, className = "" }: {
  kind: "wa" | "em";
  label: string;
  doneLabel: string;
  disabled?: boolean;
  solid?: boolean;
  onSend: () => void;
  className?: string;
}) {
  const [st, setSt] = useState<"idle" | "sending" | "done">("idle");
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const play = () => {
    if (disabled || st !== "idle") return;
    onSend();
    const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
    if (reduce) { setSt("done"); later(() => setSt("idle"), 2400); return; }
    setSt("sending");
    later(() => { setSt("done"); later(() => setSt("idle"), 2600); }, 2550);
  };
  return (
    <button type="button" disabled={disabled} onClick={play} aria-label={label} className={`fw-btn ${kind === "wa" ? "fw-wa" : "fw-em"} is-${st} ${solid ? "fw-solid" : ""} ${className}`}>
      <span className="fw-inner">
        {kind === "wa" ? WA_STAGE : EM_STAGE}
        <span className="fw-label">{label}</span>
        <span className="fw-done" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="9" style={{ fill: "var(--fwa)" }} /><path className="fw-tick" d="M5.3 9.3l2.4 2.4 5-5.2" fill="none" stroke="#0d1418" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span>{doneLabel}</span>
        </span>
      </span>
      <span className="fw-sr" aria-live="polite">{st === "done" ? doneLabel : ""}</span>
    </button>
  );
}
