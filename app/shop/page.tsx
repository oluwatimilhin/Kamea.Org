import type { Metadata } from "next"; import { ShopBrowser } from "@/components/products/ShopBrowser";
export const metadata: Metadata = { title: "Shop", description: "Browse Kamea's curated lifestyle, gift, and handmade-inspired collection." };
export default async function Shop({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) { const params = await searchParams; return <main><ShopBrowser initialCategory={params.category || ""} initialQuery={params.q || ""}/></main>; }
