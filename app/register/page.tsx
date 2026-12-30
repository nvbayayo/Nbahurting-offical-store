 "use client";
import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/browser";

export default function RegisterPage() {
  const [email,setEmail] = useState(""); const [password,setPassword] = useState("");
  const [message,setMessage] = useState(""); const [busy,setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      setMessage("Account request submitted. Check your email if confirmation is enabled.");
    } catch (err) { setMessage(err instanceof Error ? err.message : "Registration failed"); }
    finally { setBusy(false); }
  }
  return <main className="mx-auto max-w-md px-5 py-16"><div className="panel p-7"><h1 className="text-2xl font-black">Create account</h1><form onSubmit={submit} className="mt-6 space-y-4"><input className="field" type="email" placeholder="Email" required value={email} onChange={e=>setEmail(e.target.value)}/><input className="field" type="password" minLength={8} placeholder="Password (8+ characters)" required value={password} onChange={e=>setPassword(e.target.value)}/><button disabled={busy} className="btn w-full">{busy?"Creating...":"Create account"}</button></form>{message && <p className="mt-4 text-sm text-violet-200">{message}</p>}<p className="mt-5 text-sm muted">Already registered? <Link href="/login" className="text-violet-300">Login</Link></p></div></main>;
}
