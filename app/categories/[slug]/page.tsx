import { ShopBrowser } from "@/components/products/ShopBrowser"; import { categories } from "@/data/categories";
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const category = categories.find(c => c.slug === slug); return <main><ShopBrowser initialCategory={category?.slug || slug}/></main>; }
