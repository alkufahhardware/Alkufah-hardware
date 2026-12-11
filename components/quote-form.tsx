"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { categories, company, waLink } from "@/lib/data";

export function QuoteForm() {
  const [f, setF] = useState({ name: "", company: "", phone: "", category: "", details: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const msg = () => `Quote request\nName: ${f.name}\nCompany: ${f.company}\nPhone: ${f.phone}\nCategory: ${f.category}\nDetails: ${f.details}`;
  const input = "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange focus:ring-4 focus:ring-orange/15";

  return (
    <form onSubmit={(e) => { e.preventDefault(); window.open(waLink(msg()), "_blank"); }} className="rounded-3xl bg-[#f1ebe0] p-8">
      <h2 className="font-display text-4xl font-black uppercase">Request a quote</h2>
      <p className="mt-1 text-sm text-ink/60">Opens WhatsApp with your request filled in.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <input required placeholder="Your name" value={f.name} onChange={set("name")} className={input} autoComplete="name" />
        <input placeholder="Company" value={f.company} onChange={set("company")} className={input} autoComplete="organization" />
        <input required type="tel" placeholder="Phone" value={f.phone} onChange={set("phone")} className={input} autoComplete="tel" />
        <select value={f.category} onChange={set("category")} className={input}>
          <option value="">Category</option>
          {categories.map((c) => <option key={c.slug}>{c.name}</option>)}
        </select>
        <textarea required rows={5} placeholder="Tool, size, quantity, brand preference…" value={f.details} onChange={set("details")} className={`${input} sm:col-span-2`} />
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-orange-dark"><Send className="size-4" />Send via WhatsApp</button>
        <a href={`mailto:${company.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(msg())}`} className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-ink hover:text-white">Send by email</a>
      </div>
    </form>
  );
}
