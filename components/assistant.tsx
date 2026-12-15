"use client";
import { useEffect, useRef, useState } from "react";
import { thumb, brandName, byId, company, faqs, products, tel } from "@/lib/data";
import { rank, tasks } from "@/lib/finder";
import { Icon } from "./Icons";
import { waLink } from "./store";

type Msg = { from: "bot" | "me"; text: string; picks?: string[]; links?: { label: string; href: string }[] };

const KEYS: Record<string, string[]> = {
  outside: ["outside", "diameter", "shaft", "length", "width", "caliper", "micrometer"],
  inside: ["inside", "bore", "hole", "slot", "sleeve"],
  depth: ["depth", "step", "shoulder", "recess", "blind"],
  height: ["height", "layout", "scribe", "scribing", "surface plate"],
  thickness: ["thickness", "sheet", "gasket", "plate", "tube wall"],
  runout: ["runout", "indicator", "align", "alignment", "flatness", "set-up", "setup", "vise"],
  angle: ["angle", "square", "squareness", "protractor", "bevel", "90"],
  weld: ["weld", "welding", "fillet", "undercut", "bead"],
  coating: ["paint", "coating", "film", "wet film", "gauge number"],
};

const INTENTS: { re: RegExp; reply: () => Msg }[] = [
  { re: /\b(hi|hello|hey|salam|assalam)\b/, reply: () => ({ from: "bot", text: "Hello! I can help you pick a measuring tool, check delivery, or connect you with our team. What do you need?" }) },
  { re: /deliver|shipping|ship\b/, reply: () => ({ from: "bot", text: faqs.find((f) => /deliver/i.test(f.q))?.a ?? "We deliver across the UAE. Orders above AED 500 are delivered free." }) },
  { re: /price|cost|quote|how much|rate/, reply: () => ({ from: "bot", text: faqs[0].a, links: [{ label: "Browse products", href: "/products/" }] }) },
  { re: /where|location|address|shop|visit|map|open|timing|hours/, reply: () => ({ from: "bot", text: `${company.street}, ${company.area}. Call ${company.phone} or WhatsApp ${company.mobile} before you come. We do not list opening hours here, so please call to confirm.`, links: [{ label: "Open in Google Maps", href: company.map }] }) },
  { re: /calibrat|certificate|cert\b/, reply: () => ({ from: "bot", text: faqs.find((f) => /calibration/i.test(f.q))?.a ?? "Ask us for your model and we will confirm." }) },
  { re: /brand|mitutoyo|mitsubishi|kyocera|loctite|kprix|kristeel|lyon|magicut|miranda/, reply: () => ({ from: "bot", text: "Insize and Mitutoyo are on this site now. More brands are being added soon. Tell us what you need and we will check stock for other brands too.", links: [{ label: "Ask on WhatsApp", href: waLink("Hello Al Kufah Hardware, do you stock: ") }] }) },
  { re: /phone|call|number|contact|email|mail/, reply: () => ({ from: "bot", text: `Mobile/WhatsApp ${company.mobile}. Shop ${company.phone}. Email ${company.email}.`, links: [{ label: "Call the shop", href: tel(company.phone) }] }) },
  { re: /human|person|agent|expert|staff|someone/, reply: () => ({ from: "bot", text: "Sure. Our team replies the same working day.", links: [{ label: "Chat on WhatsApp", href: waLink("Hello Al Kufah Hardware, I would like to talk to someone about: ") }] }) },
];

function answer(input: string): Msg {
  const t = input.toLowerCase().trim();
  // 1. a model code or product name
  const words = t.split(/[^a-z0-9.-]+/).filter((w) => w.length > 1);
  const byCode = products.filter((p) => words.some((w) => w === p.id || w === p.code.toLowerCase()));
  if (byCode.length) return { from: "bot", text: `Here is what I found for that model.`, picks: byCode.slice(0, 3).map((p) => p.id) };
  const named = products.filter((p) => p.name.toLowerCase().split(" ").length > 1 && t.includes(p.name.toLowerCase()));
  if (named.length) return { from: "bot", text: "These match what you typed.", picks: named.slice(0, 3).map((p) => p.id) };
  // 2. fixed intents
  for (const i of INTENTS) if (i.re.test(t)) return i.reply();
  // 3. a measuring job
  let best = ""; let top = 0;
  for (const [task, keys] of Object.entries(KEYS)) {
    const n = keys.filter((k) => t.includes(k)).length;
    if (n > top) { top = n; best = task; }
  }
  if (best) {
    const task = tasks.find((x) => x.id === best)!;
    const r = rank(best, null, null).slice(0, 3);
    return { from: "bot", text: `For ${task.label.toLowerCase()}, these are the Insize tools I would start with. ${r[0] ? byId(r[0].id).name + ": " + r[0].why : ""}`, picks: r.map((x) => x.id), links: [{ label: "Answer 3 more questions for a better match", href: `/find-your-tool/?t=${best}` }] };
  }
  // 4. loose product search
  const loose = products.filter((p) => words.some((w) => w.length > 3 && `${p.name} ${p.short}`.toLowerCase().includes(w)));
  if (loose.length) return { from: "bot", text: "I found these. Tap one for details.", picks: loose.slice(0, 3).map((p) => p.id) };
  return { from: "bot", text: "I am not sure about that one. Tell me what you want to measure, or send it to our team and they will reply the same working day.", links: [{ label: "Find your tool", href: "/find-your-tool/" }, { label: "Send to our team on WhatsApp", href: waLink(`Hello Al Kufah Hardware, ${input}`) }] };
}

const QUICK = ["Help me find a tool", "Delivery", "How do I get a price?", "Where is the shop?", "Talk to a person"];

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi, I am the Al Kufah assistant. Ask about a tool, a model number, delivery or the shop." }]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, open]);

  const send = (raw: string) => {
    const t = raw.trim();
    if (!t) return;
    const rep = t === "Help me find a tool" ? ({ from: "bot", text: "What are you measuring? For example outside diameter, a bore, depth, height, thickness, runout, an angle or a weld.", links: [{ label: "Open the full tool finder", href: "/find-your-tool/" }] } as Msg) : answer(t);
    setMsgs((m) => [...m, { from: "me", text: t }, rep]);
    setText("");
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 z-[45] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {!open && (
          <>
            <a href={waLink("Hello Al Kufah Hardware, ")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,.45)] transition hover:scale-105 sm:size-14">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.2 8.2 0 1 1 7 3.87Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.3-.23.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7 1.56.67 2.17.73 2.95.62.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.23-.16-.48-.28Z" /></svg>
            </a>
            <button type="button" onClick={() => setOpen(true)} aria-label="Open chat assistant" className="relative grid size-12 place-items-center rounded-full bg-accent text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,.45)] transition hover:scale-105 sm:size-14">
              <Icon name="bot" size={24} strokeWidth={1.8} />
              <span className="absolute -right-0.5 -top-0.5 size-3.5 rounded-full bg-orange ring-2 ring-white" />
            </button>
          </>
        )}
      </div>

      {open && (
        <div role="dialog" aria-label="Al Kufah assistant" className="anim-chat fixed inset-x-3 bottom-3 z-[55] flex max-h-[80vh] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-12px_rgba(0,0,0,.45)] ring-1 ring-line sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[390px]">
          <div className="footer-gradient flex items-center justify-between gap-3 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-white/15"><Icon name="bot" size={19} strokeWidth={1.8} /></span>
              <div className="leading-tight"><p className="text-[15px] font-semibold">Al Kufah assistant</p><p className="text-[12px] text-white/75">Tools, delivery and quotes</p></div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid size-9 place-items-center rounded-full hover:bg-white/15"><Icon name="x" size={18} /></button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-paper px-3.5 py-4" style={{ minHeight: 240 }}>
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] space-y-2 rounded-2xl px-3.5 py-2.5 text-[14.5px] leading-snug ${m.from === "me" ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-line-soft"}`}>
                  <p className="whitespace-pre-line">{m.text}</p>
                  {m.picks && (
                    <ul className="space-y-1.5">
                      {m.picks.map((id) => {
                        const p = byId(id);
                        return (
                          <li key={id}>
                            <a href={`/products/${p.id}/`} className="flex items-center gap-2.5 rounded-xl bg-chip p-1.5 hover:bg-accent-soft">
                              <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#F3F4F1] p-1">{p.img && <img src={thumb(p)} alt="" className="size-full object-contain mix-blend-multiply" />}</span>
                              <span className="min-w-0"><span className="block truncate text-[13.5px] font-semibold">{p.name}</span><span className="block text-[12px] text-muted">{brandName(p)} {p.code}</span></span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {m.links && (
                    <div className="flex flex-wrap gap-1.5">
                      {m.links.map((l) => (
                        <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="rounded-lg bg-accent-soft px-2.5 py-1.5 text-[13px] font-semibold text-accent hover:bg-accent hover:text-white">{l.label}</a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={end} />
          </div>

          <div className="border-t border-line-soft bg-white p-3">
            <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {QUICK.map((q) => (<button key={q} type="button" onClick={() => send(q)} className="shrink-0 rounded-full bg-chip px-3 py-1.5 text-[13px] font-medium text-ink-2 hover:bg-accent-soft hover:text-accent">{q}</button>))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-2">
              <label htmlFor="bot-in" className="sr-only">Message</label>
              <input id="bot-in" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about a tool or a model" autoComplete="off" className="h-11 min-w-0 flex-1 rounded-lg border border-line bg-white px-3 text-[15px] outline-none focus:border-ink" />
              <button type="submit" aria-label="Send" className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent text-white hover:brightness-110"><Icon name="send" size={18} /></button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
