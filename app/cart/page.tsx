import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { CartPage } from "@/components/pages";

export const metadata: Metadata = { title: "Your cart | Al Kufah Hardware", description: "Review your quote list and send it to Al Kufah Hardware on WhatsApp or email.", robots: { index: false } };
export default function Page() { return <Shell><CartPage /></Shell>; }
