import Link from "next/link";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { categories, company, tel } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/70">
      <div className="stripe h-2 w-full" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-xl bg-white p-3"><img src="/logo.png" alt="Al Kufah Hardware" className="h-12" /></div>
          <p className="mt-5 text-sm leading-relaxed">20 years supplying precision CNC and lathe tooling to workshops, fabricators and manufacturers across the UAE.</p>
        </div>
        <div>
          <h3 className="font-display text-xl font-extrabold uppercase text-white">Categories</h3>
          <ul className="mt-4 grid gap-2 text-sm">
            {categories.slice(0, 7).map((c) => <li key={c.slug}><Link href={`/products/?c=${c.slug}`} className="hover:text-orange">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-extrabold uppercase text-white">Contact</h3>
          <ul className="mt-4 grid gap-3 text-sm">
            <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-orange" />{company.address}</li>
            <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0 text-orange" /><span><a href={tel(company.mobile)} className="hover:text-white">{company.mobile}</a><br /><a href={tel(company.phone)} className="hover:text-white">{company.phone}</a><br /><a href={tel(company.tel2)} className="hover:text-white">{company.tel2}</a></span></li>
            <li className="flex gap-2"><Printer className="mt-0.5 size-4 shrink-0 text-orange" />Fax {company.fax}</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-extrabold uppercase text-white">Email</h3>
          <ul className="mt-4 grid gap-2 text-sm">
            {[company.email, company.email2, company.email3].map((e) => <li key={e} className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0 text-orange" /><a href={`mailto:${e}`} className="break-all hover:text-white">{e}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-xs sm:flex-row">
          <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <span>Industrial Area No. 2, Sharjah, UAE</span>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[18vw] font-black uppercase leading-[0.8] text-white/[0.03]">Al Kufah</div>
    </footer>
  );
}
