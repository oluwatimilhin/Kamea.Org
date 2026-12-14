import { Product } from "@/types";

type ProductRow = Omit<Product, "stockStatus" | "images" | "colors" | "specifications"> & {
  stock_status: Product["stockStatus"];
  images: Product["images"];
  colors: Product["colors"];
  specifications: Product["specifications"];
};

export function productFromRow(row: ProductRow): Product {
  return { ...row, stockStatus: row.stock_status };
}

export function productToRow(product: Product): ProductRow {
  return { id: product.id, name: product.name, slug: product.slug, description: product.description, price: product.price, category: product.category, stock_status: product.stockStatus, featured: product.featured, images: product.images, colors: product.colors, specifications: product.specifications };
}

export function supabaseRestUrl(path: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) throw new Error("Supabase environment variables are missing.");
  return { url: `${url}/rest/v1/${path}`, key };
}

export function supabaseAuthUrl(path: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) throw new Error("Supabase environment variables are missing.");
  return { url: `${url}/auth/v1/${path}`, key };
}
