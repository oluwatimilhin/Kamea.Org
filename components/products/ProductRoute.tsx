"use client";

import { useCatalog } from "@/context/CatalogContext";
import { ProductDetail } from "./ProductDetail";

export function ProductRoute({ slug }: { slug: string }) { const { products } = useCatalog(); return <ProductDetail product={products.find(product => product.slug === slug)}/>; }
