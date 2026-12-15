import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { ProductsPage } from "@/components/pages";

export const metadata: Metadata = { title: "Insize and Mitutoyo measuring tools | Al Kufah Hardware, Sharjah", description: "Insize and Mitutoyo calipers, micrometers, indicators, bore gauges, height gauges and more from Industrial Area 2, Sharjah. Same-day quotes." };
export default function Page() { return <Shell><ProductsPage /></Shell>; }
