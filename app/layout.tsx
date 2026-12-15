import { Loader } from "@/components/loader";
import type { Metadata } from "next";
import "./globals.css";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL("https://alkufahhardware.com"),
  title: "Al Kufah Hardware | Insize and Mitutoyo measuring tools, Industrial Area 2, Sharjah",
  description:
    "Insize and Mitutoyo calipers, micrometers, gauges, indicators and more from Shop 11, Latifa Bldg, Industrial Area 2, Sharjah. Same-day quotes, free delivery over AED 500.",
  openGraph: { title: "Al Kufah Hardware, Sharjah", images: ["/logo.png"], type: "website" },
  icons: { icon: "/favicon.png" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  name: company.name,
  url: "https://alkufahhardware.com",
  logo: "https://alkufahhardware.com/logo.png",
  telephone: company.phone,
  faxNumber: company.fax,
  email: company.email,
  address: { "@type": "PostalAddress", streetAddress: "Shop No. 11, Latifa Bldg, Industrial Area No. 2", addressLocality: "Sharjah", addressCountry: "AE" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300..800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('ak-seen'))document.documentElement.classList.add('seen')}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Loader />
        {children}
      </body>
    </html>
  );
}
