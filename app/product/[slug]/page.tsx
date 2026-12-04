import type { Metadata } from "next";
import { products } from "@/data/products";
import { ProductRoute } from "@/components/products/ProductRoute";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return { title: product?.name || "Product", description: product?.description };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return <main><ProductRoute slug={slug}/></main>;
}
