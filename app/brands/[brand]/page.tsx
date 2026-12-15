import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/shell";
import { ProductsPage } from "@/components/pages";
import { brandInfo, type BrandId } from "@/lib/data";

type Params = { params: Promise<{ brand: string }> };
const ids = Object.keys(brandInfo) as BrandId[];

export const dynamicParams = false;
export function generateStaticParams() { return ids.map((brand) => ({ brand })); }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { brand } = await params;
  const b = brandInfo[brand as BrandId];
  if (!b) return {};
  return {
    title: `${b.name} measuring tools | Al Kufah Hardware, Sharjah`,
    description: `${b.text}`,
    alternates: { canonical: `/brands/${brand}/` },
  };
}

export default async function Page({ params }: Params) {
  const { brand } = await params;
  if (!ids.includes(brand as BrandId)) notFound();
  return <Shell><ProductsPage key={brand} brand={brand as BrandId} /></Shell>;
}
