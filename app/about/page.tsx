import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { AboutPage } from "@/components/pages";

export const metadata: Metadata = { title: "About | Al Kufah Hardware, Sharjah", description: "Al Kufah Hardware Trdg. L.L.C has supplied lathe, CNC and measuring tools in Sharjah since 2002." };
export default function Page() { return <Shell><AboutPage /></Shell>; }
