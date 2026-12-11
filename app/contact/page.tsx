import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { ContactPage } from "@/components/pages";

export const metadata: Metadata = { title: "Contact | Al Kufah Hardware, Sharjah", description: "Visit, call or message Al Kufah Hardware in Industrial Area 2, Sharjah. Send a model number or photo for a same-day Insize quote." };
export default function Page() { return <Shell><ContactPage /></Shell>; }
