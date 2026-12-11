"use client";
import { useEffect } from "react";
/** Staggered entrance: every .reveal rises in once when its section arrives. Content is visible without script. */
export function Reveals() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    const t = setTimeout(() => els.forEach((el) => el.classList.add("in")), 4000);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  return null;
}
