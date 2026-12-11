import { Marquee } from "@/components/ui/marquee";
import { brandLogos, dealerBrands } from "@/lib/data";

export function Brands() {
  return (
    <section id="brands" className="scroll-mt-24 border-b border-ink/10 bg-white py-14">
      <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-ink/50">Authorised stock from brands the industry trusts</p>
      <div className="relative mt-8 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <Marquee duration={30}>
          {brandLogos.map((b) => (
            <img key={b.name} src={b.img} alt={b.name} className="h-16 w-auto grayscale opacity-70 mix-blend-multiply transition hover:grayscale-0 hover:opacity-100" />
          ))}
        </Marquee>
      </div>
      <div className="relative mt-6 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <Marquee reverse duration={28}>
          {dealerBrands.map((b) => (
            <span key={b} className="flex items-center gap-10 font-display text-3xl font-extrabold uppercase text-ink/25">
              {b}<span className="size-2 rotate-45 bg-orange" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
