"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { brandName, byId, company, wa } from "@/lib/data";

export type Line = { key: string; id: string; size: string; qty: number };

type Panel = null | "search" | "cart" | "menu";
type Store = {
  lines: Line[];
  count: number;
  add: (id: string, size?: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  message: (name: string, note: string) => string;
  panel: Panel;
  setPanel: (p: Panel) => void;
  openId: string | null;
  open: (id: string | null) => void;
  heroBrand: string;
  setHeroBrand: (b: string) => void;
  added: string | null;
};

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider missing");
  return s;
};

const KEY = "alkufah-quote-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [panel, setPanel] = useState<Panel>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [heroBrand, setHeroBrand] = useState("insize");
  const [added, setAdded] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  }, [lines]);

  const add = useCallback((id: string, size = "", qty = 1) => {
    const key = `${id}|${size}`;
    setLines((ls) => (ls.some((l) => l.key === key) ? ls.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l)) : [...ls, { key, id, size, qty }]));
    setAdded(byId(id).name);
    window.setTimeout(() => setAdded(null), 2400);
  }, []);
  const setQty = useCallback((key: string, qty: number) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(999, qty || 1)) } : l))), []);
  const remove = useCallback((key: string) => setLines((ls) => ls.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const message = useCallback(
    (name: string, note: string) => {
      const rows = lines.map((l, n) => {
        const p = byId(l.id);
        return `${n + 1}. ${brandName(p)} ${p.code ? p.code + " " : ""}${p.name}${l.size ? ` (${l.size})` : ""} x ${l.qty}`;
      });
      return ["Quotation request for Al Kufah Hardware", ...rows, note && `Note: ${note}`, name && `From: ${name}`].filter(Boolean).join("\n");
    },
    [lines],
  );

  // lock page scroll while a panel or the product view is open
  useEffect(() => {
    const locked = panel !== null || openId !== null;
    document.documentElement.style.overflow = locked ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [panel, openId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setPanel(null); setOpenId(null); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo<Store>(
    () => ({
      lines, count: lines.reduce((n, l) => n + l.qty, 0), add, setQty, remove, clear, message,
      panel, setPanel, openId, open: (id: string | null) => { if (id) window.location.assign(`/products/${id}/`); else setOpenId(null); }, heroBrand, setHeroBrand, added,
    }),
    [lines, add, setQty, remove, clear, message, panel, openId, heroBrand, added],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const waLink = (text: string) => wa(text);
export const mailLink = (text: string) => `mailto:${company.email}?subject=${encodeURIComponent("Quotation request")}&body=${encodeURIComponent(text)}`;
