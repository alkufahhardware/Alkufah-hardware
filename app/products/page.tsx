import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { ProductsPage } from "@/components/pages";

export const metadata: Metadata = { title: "Insize products | Al Kufah Hardware, authorized Insize dealer in the UAE", description: "Insize calipers, micrometers, indicators, gauges, squares and more from Industrial Area 2, Sharjah. Same-day quotes." };
export default function Page() { return <Shell><ProductsPage /></Shell>; }
