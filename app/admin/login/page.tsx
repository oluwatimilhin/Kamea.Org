"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Mode = "login" | "signup";

export default function AdminLoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const signup = mode === "signup";

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    if (signup && password !== confirmPassword) return setMessage("Passwords do not match.");
    setBusy(true);
    try {
      const response = await fetch("/api/auth/" + mode, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim(), password }) });
      const data = await response.json();
      if (!response.ok) return setMessage(data.error || "Something went wrong.");
      if (signup && data.needsConfirmation) {
        setMessage("Account created. Check your email to confirm it, then sign in.");
        setMode("login"); setPassword(""); setConfirmPassword(""); return;
      }
      const next = new URLSearchParams(window.location.search).get("next");
      router.push(next?.startsWith("/admin") ? next : "/admin");
      router.refresh();
    } catch {
      setMessage("We could not reach the sign-in service. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return <main className="min-h-[65vh] bg-[#f5efe6] px-5 py-16 sm:py-24"><div className="mx-auto max-w-md bg-[#faf8f4] p-7 sm:p-10"><Link href="/" className="text-xs font-semibold underline underline-offset-4">Back to storefront</Link><p className="eyebrow mt-10">Kamea admin</p><h1 className="mt-3 font-serif text-4xl">{signup ? "Create your admin account." : "Welcome back."}</h1><p className="mt-4 text-sm leading-6 text-[#735f4c]">{signup ? "Create a private account to monitor and manage your product catalogue." : "Sign in to manage the Kamea product catalogue."}</p><form onSubmit={submit} className="mt-8 space-y-4"><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Email address</span><input required type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]" /></label><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Password</span><input required minLength={6} type="password" autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={event => setPassword(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]" /></label>{signup && <label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Confirm password</span><input required minLength={6} type="password" autoComplete="new-password" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]" /></label>}{message && <p role="status" className="bg-[#f5efe6] p-3 text-xs leading-5">{message}</p>}<button disabled={busy} className="w-full bg-[#463528] py-4 text-sm font-bold text-white disabled:opacity-60">{busy ? "Please wait…" : signup ? "Create account" : "Sign in"}</button></form><button type="button" onClick={() => { setMode(signup ? "login" : "signup"); setMessage(""); setPassword(""); setConfirmPassword(""); }} className="mt-6 text-xs font-semibold underline underline-offset-4">{signup ? "Already have an account? Sign in" : "Create a new admin account"}</button></div></main>;
}
