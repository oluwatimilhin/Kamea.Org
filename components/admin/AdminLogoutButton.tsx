"use client";

import { useRouter } from "next/navigation";

export function AdminLogoutButton() { const router = useRouter(); const logout = async () => { await fetch("/api/auth/logout", { method: "POST" }); router.push("/admin/login"); router.refresh(); }; return <button onClick={logout} className="text-xs font-bold underline underline-offset-4">Sign out</button>; }
