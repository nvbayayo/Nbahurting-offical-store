 "use client";
import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/browser";

export default function LoginPage() {
  const [email,setEmail] = useState(""); const [password,setPassword] = useState("");
  const [message,setMessage] = useState(""); const [busy,setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.href = "/account";
    } catch (err) { setMessage(err instanceof Error ? err.message : "Login failed"); }
    finally { setBusy(false); }
  }
  return <main className="mx-auto max-w-md px-5 py-16"><div className="panel p-7"><h1 className="text-2xl font-black">Customer login</h1><p className="mt-2 text-sm muted">Sign in to view your orders.</p><form onSubmit={submit} className="mt-6 space-y-4"><input className="field" type="email" placeholder="Email" required value={email} onChange={e=>setEmail(e.target.value)}/><input className="field" type="password" placeholder="Password" required value={password} onChange={e=>setPassword(e.target.value)}/><button disabled={busy} className="btn w-full">{busy?"Signing in...":"Sign in"}</button></form>{message && <p className="mt-4 text-sm text-rose-300">{message}</p>}<p className="mt-5 text-sm muted">New customer? <Link className="text-violet-300" href="/register">Create account</Link></p></div></main>;
}
