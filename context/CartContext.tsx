"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CartItem, Product } from "@/types";
type CartContextValue = { items: CartItem[]; addItem: (product: Product, quantity?: number, color?: string) => void; removeItem: (id: string) => void; updateQuantity: (id: string, quantity: number) => void; itemCount: number; subtotal: number; };
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const stored = window.localStorage.getItem("kamea-cart"); if (stored) setItems(JSON.parse(stored)); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) window.localStorage.setItem("kamea-cart", JSON.stringify(items)); }, [items, ready]);
  const value = useMemo(() => ({ items, addItem: (product: Product, quantity = 1, color?: string) => setItems(current => { const found = current.find(item => item.product.id === product.id && item.color === color); return found ? current.map(item => item === found ? { ...item, quantity: item.quantity + quantity } : item) : [...current, { product, quantity, color }]; }), removeItem: (id: string) => setItems(current => current.filter(item => item.product.id !== id)), updateQuantity: (id: string, quantity: number) => setItems(current => quantity < 1 ? current.filter(item => item.product.id !== id) : current.map(item => item.product.id === id ? { ...item, quantity: Math.min(quantity, 99) } : item)), itemCount: items.reduce((sum, item) => sum + item.quantity, 0), subtotal: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0) }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => { const context = useContext(CartContext); if (!context) throw new Error("useCart must be used inside CartProvider"); return context; };
