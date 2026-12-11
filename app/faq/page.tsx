import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { FaqPage } from "@/components/pages";

export const metadata: Metadata = { title: "FAQ | Al Kufah Hardware, Sharjah", description: "Prices, delivery, sizes and choosing the right Insize tool, answered by Al Kufah Hardware." };
export default function Page() { return <Shell><FaqPage /></Shell>; }
