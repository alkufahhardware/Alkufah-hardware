import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { Finder } from "@/components/finder";

export const metadata: Metadata = {
  title: "Find your tool | Al Kufah Hardware, authorized Insize dealer in the UAE",
  description: "Pick what you measure, how precise it must be and how you like to read it. We suggest the right Insize tool. Same-day quotes from Sharjah.",
};

export default function Page() {
  return (
    <Shell>
      <Finder />
    </Shell>
  );
}
