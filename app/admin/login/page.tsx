"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim(), password }) });
      const data = await response.json();
      if (!response.ok) return setMessage(data.error || "Something went wrong.");
      const next = new URLSearchParams(window.location.search).get("next");
      router.push(next?.startsWith("/admin") ? next : "/admin");
      router.refresh();
    } catch {
      setMessage("We could not reach the sign-in service. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return <main className="min-h-[65vh] bg-[#f5efe6] px-5 py-16 sm:py-24"><div className="mx-auto max-w-md bg-[#faf8f4] p-7 sm:p-10"><Link href="/" className="text-xs font-semibold underline underline-offset-4">Back to storefront</Link><p className="eyebrow mt-10">Kamea admin</p><h1 className="mt-3 font-serif text-4xl">Owner sign in</h1><p className="mt-4 text-sm leading-6 text-[#735f4c]">Sign in to manage the Kamea product catalogue.</p><form onSubmit={submit} className="mt-8 space-y-4"><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Owner email address</span><input required type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]" /></label><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Password</span><input required minLength={6} type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]" /></label>{message && <p role="status" className="bg-[#f5efe6] p-3 text-xs leading-5">{message}</p>}<button disabled={busy} className="w-full bg-[#463528] py-4 text-sm font-bold text-white disabled:opacity-60">{busy ? "Please wait…" : "Sign in"}</button></form><Link href="/admin/setup" className="mt-6 block text-center text-xs font-semibold underline underline-offset-4">Create an account</Link></div></main>;
}
