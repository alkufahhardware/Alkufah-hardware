# Al Kufah Hardware — website redesign

Next.js 15 + Tailwind CSS 4 + Framer Motion. Animated components in `components/ui/` are ports of 21st.dev / Aceternity / Magic UI patterns
(Spotlight, Marquee, Number Ticker, Word Rotate, Spotlight Card, 3D Tilt Card, Blur Fade, Shimmer Button, Scroll Progress).

## Run
    npm install
    npm run dev        # http://localhost:3000

## Deploy (static, e.g. Hostinger)
    npm run build      # outputs ./out
Zip the contents of `out/` and upload to public_html.

## Edit content
All text, phones, emails, categories, products and brands live in `lib/data.ts`.
Add a product: drop a transparent PNG in `public/img/` and add an entry to `products`.
