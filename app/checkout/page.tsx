 "use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

type Product = { id:string; name:string; game:string; price_paise:number };
export default function CheckoutPage() {
  const params = useSearchParams(); const productId = params.get("product") ?? "";
  const [product,setProduct] = useState<Product|null>(null);
  const [playerId,setPlayerId] = useState(""); const [serverId,setServerId] = useState("");
  const [message,setMessage] = useState(""); const [busy,setBusy] = useState(false);
  useEffect(()=>{ if(!productId)return; const supabase=createClient(); supabase.from("products").select("id,name,game,price_paise").eq("id",productId).single().then(({data})=>setProduct(data as Product|null)); },[productId]);
  async function submit(e:React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase=createClient(); const {data:{user}}=await supabase.auth.getUser();
      if(!user) { window.location.href="/login"; return; }
      const response=await fetch("/api/v1/orders",{method:"POST",headers:{"Content-Type":"application/json","Idempotency-Key":crypto.randomUUID()},body:JSON.stringify({productId,playerId,serverId:serverId||undefined})});
      const result=await response.json();
      if(!response.ok) throw new Error(result.error?.message ?? result.error ?? "Order failed");
      window.location.href=`/checkout/payment?order=${encodeURIComponent(result.order.id)}`;
    } catch(err) { setMessage(err instanceof Error?err.message:"Unable to create order"); }
    finally { setBusy(false); }
  }
  return <main className="mx-auto max-w-xl px-5 py-12"><h1 className="text-3xl font-black">Checkout</h1><div className="panel mt-6 p-6">{product?<><p className="text-sm text-violet-300">{product.game}</p><h2 className="mt-1 text-xl font-bold">{product.name}</h2><p className="mt-2 text-2xl font-black">₹{(product.price_paise/100).toFixed(2)}</p><p className="mt-3 text-xs muted">Supplier player verification is currently unavailable. Check your game ID carefully before submitting.</p></>:<p className="muted">Loading product or product not found.</p>}<form onSubmit={submit} className="mt-6 space-y-3"><label className="block text-sm">Player ID<input className="field mt-1" value={playerId} onChange={e=>setPlayerId(e.target.value)} required/></label><label className="block text-sm">Server ID (if applicable)<input className="field mt-1" value={serverId} onChange={e=>setServerId(e.target.value)}/></label><button disabled={!product||busy} className="btn w-full">{busy?"Creating order...":"Create order"}</button></form>{message&&<p className="mt-4 text-sm text-rose-300">{message}</p>}</div></main>;
}
