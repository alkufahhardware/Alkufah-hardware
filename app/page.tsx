import { Hero } from "@/components/hero";
import { Shell } from "@/components/shell";
import { About, BrandEdit, BrandMarquee, Categories, Faq, Featured, Guides, Industries, Testimonials, TrustStrip } from "@/components/sections";

/* Categories show empty "Adding soon" tiles until more brands go live. Set to false to hide. */
const SHOW_CATEGORIES = true;

export default function Home() {
  return (
    <Shell>
      <main>
        <Hero />
        <TrustStrip />
        <BrandMarquee />
        {SHOW_CATEGORIES && <Categories />}
        <Featured />
        <BrandEdit />
        <Industries />
        <About />
        <Guides />
        <Testimonials />
        <Faq />
      </main>
    </Shell>
  );
}
