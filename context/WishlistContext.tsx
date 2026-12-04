"use client";
import { createContext, useContext, useEffect, useState } from "react";
const WishlistContext = createContext<{ ids: string[]; toggle: (id: string) => void }>({ ids: [], toggle: () => {} });
export function WishlistProvider({ children }: { children: React.ReactNode }) { const [ids, setIds] = useState<string[]>([]); useEffect(() => { const saved = localStorage.getItem("kamea-wishlist"); if (saved) setIds(JSON.parse(saved)); }, []); const toggle = (id: string) => setIds(current => { const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id]; localStorage.setItem("kamea-wishlist", JSON.stringify(next)); return next; }); return <WishlistContext.Provider value={{ ids, toggle }}>{children}</WishlistContext.Provider>; }
export const useWishlist = () => useContext(WishlistContext);
