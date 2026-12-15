import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { BrandsPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Brands | Al Kufah Hardware, Sharjah",
  description: "Insize and Mitutoyo measuring tools from Al Kufah Hardware, Industrial Area 2, Sharjah. Same-day quotes.",
  alternates: { canonical: "/brands/" },
};
export default function Page() { return <Shell><BrandsPage /></Shell>; }
