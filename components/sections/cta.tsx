import { Mail, Phone } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { GridPattern } from "@/components/ui/grid-pattern";
import { company, tel, waLink } from "@/lib/data";

export function CTA() {
  return (
    <section className="px-5 pb-24">
      <div className="noise relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-white md:px-16 md:py-20">
        <GridPattern size={40} />
        <div className="absolute -right-24 -top-24 size-96 rounded-full bg-orange/30 blur-[100px]" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-5xl font-black uppercase leading-[0.9] md:text-7xl">Need a tool<br /><span className="text-orange">by tomorrow?</span></h2>
            <p className="mt-5 max-w-lg text-white/65">Send the size or a photo and we&apos;ll reply with price and stock today.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ShimmerButton href={waLink()} target="_blank">WhatsApp us</ShimmerButton>
              <a href={`mailto:${company.email}?subject=Quote request`} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-ink"><Mail className="size-4" />Email quote</a>
            </div>
          </div>
          <div className="grid gap-3">
            {[company.mobile, company.phone, company.tel2].map((n) => (
              <a key={n} href={tel(n)} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur transition hover:border-orange hover:bg-orange">
                <span className="font-display text-2xl font-extrabold tracking-wide">{n}</span>
                <Phone className="size-5 transition group-hover:rotate-12" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
