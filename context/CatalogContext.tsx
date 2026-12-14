"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products as demoProducts } from "@/data/products";
import { Product } from "@/types";

export const CATALOG_STORAGE_KEY = "kamea-admin-products";
type CatalogContextValue = { products: Product[]; addProduct: (product: Product) => Promise<void>; removeProduct: (id: string) => Promise<void>; resetProducts: () => Promise<void> };
const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(demoProducts);
  const [ready, setReady] = useState(false);
  useEffect(() => { fetch("/api/catalog", { cache: "no-store" }).then(response => response.ok ? response.json() : Promise.reject()).then(data => setProducts(data.products.length ? data.products : demoProducts)).catch(() => { try { const stored = window.localStorage.getItem(CATALOG_STORAGE_KEY); if (stored) setProducts(JSON.parse(stored)); } catch {} }).finally(() => setReady(true)); }, []);
  const value = useMemo(() => ({ products, addProduct: async (product: Product) => { const response = await fetch("/api/catalog", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(product) }); if (!response.ok) throw new Error((await response.json()).error || "Unable to save product."); setProducts(current => [product, ...current]); }, removeProduct: async (id: string) => { const response = await fetch(`/api/catalog/${encodeURIComponent(id)}`, { method: "DELETE" }); if (!response.ok) throw new Error((await response.json()).error || "Unable to remove product."); setProducts(current => current.filter(product => product.id !== id)); }, resetProducts: async () => { const response = await fetch("/api/catalog/reset", { method: "POST" }); if (!response.ok) throw new Error((await response.json()).error || "Unable to reset catalogue."); setProducts(demoProducts); } }), [products]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() { const context = useContext(CatalogContext); if (!context) throw new Error("useCatalog must be used inside CatalogProvider"); return context; }
