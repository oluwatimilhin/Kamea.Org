export type Product = { id: string; name: string; slug: string; description: string; price: number; category: string; images: string[]; colors: string[]; stockStatus: "In stock" | "Low stock" | "Out of stock"; featured: boolean; badge?: string; specifications: string[] };
export type CartItem = { product: Product; quantity: number; color?: string };
