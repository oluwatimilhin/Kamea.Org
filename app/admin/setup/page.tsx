"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminSetupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [setupToken, setSetupToken] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    if (password !== confirmPassword) return setMessage("Passwords do not match.");
    setBusy(true);
    try {
      const response = await fetch("/api/auth/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim(), password, setupToken }) });
      const data = await response.json();
      if (!response.ok) return setMessage(data.error || "Something went wrong.");
      if (data.needsConfirmation) return setMessage("Account created. Check the owner email to confirm it, then sign in.");
      router.push("/admin");
      router.refresh();
    } catch {
      setMessage("We could not reach the account service. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return <main className="min-h-[65vh] bg-[#f5efe6] px-5 py-16 sm:py-24"><div className="mx-auto max-w-md bg-[#faf8f4] p-7 sm:p-10"><Link href="/admin/login" className="text-xs font-semibold underline underline-offset-4">Back to owner sign in</Link><p className="eyebrow mt-10">Kamea admin</p><h1 className="mt-3 font-serif text-4xl">Create an account</h1><p className="mt-4 text-sm leading-6 text-[#735f4c]">Use the private setup key provided by the store owner to create the single admin account.</p><form onSubmit={submit} className="mt-8 space-y-4"><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Owner email address</span><input required type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]" /></label><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Setup key</span><input required type="password" autoComplete="off" value={setupToken} onChange={event => setSetupToken(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]" /></label><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Password</span><input required minLength={6} type="password" autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]" /></label><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Confirm password</span><input required minLength={6} type="password" autoComplete="new-password" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]" /></label>{message && <p role="status" className="bg-[#f5efe6] p-3 text-xs leading-5">{message}</p>}<button disabled={busy} className="w-full bg-[#463528] py-4 text-sm font-bold text-white disabled:opacity-60">{busy ? "Creating account…" : "Create account"}</button></form></div></main>;
}
