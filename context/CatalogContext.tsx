"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products as demoProducts } from "@/data/products";
import { Product } from "@/types";

export const CATALOG_STORAGE_KEY = "kamea-admin-products";
type CatalogContextValue = { products: Product[]; addProduct: (product: Product) => void; removeProduct: (id: string) => void; resetProducts: () => void };
const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(demoProducts);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const stored = window.localStorage.getItem(CATALOG_STORAGE_KEY); if (stored) setProducts(JSON.parse(stored)); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) window.localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(products)); }, [products, ready]);
  const value = useMemo(() => ({ products, addProduct: (product: Product) => setProducts(current => [product, ...current]), removeProduct: (id: string) => setProducts(current => current.filter(product => product.id !== id)), resetProducts: () => setProducts(demoProducts) }), [products]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() { const context = useContext(CatalogContext); if (!context) throw new Error("useCatalog must be used inside CatalogProvider"); return context; }
