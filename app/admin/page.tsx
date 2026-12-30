import Link from "next/link";
import { getUser } from "@/lib/auth";
import { isAdminId } from "@/lib/security";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatINR } from "@/lib/money";

export default async function AdminPage() {
  const user=await getUser();
  if(!user) return <main className="mx-auto max-w-4xl px-5 py-16"><div className="panel p-6">Admin sign-in required. <Link href="/login" className="text-violet-300">Login</Link></div></main>;
  if(!isAdminId(user.id)) return <main className="mx-auto max-w-4xl px-5 py-16"><div className="panel p-6">Access denied.</div></main>;
  const admin=createAdminClient();
  const {data:orders}=await admin.from("topup_orders").select("id,order_number,game,amount_paise,status,created_at").order("created_at",{ascending:false}).limit(100);
  const {data:payments}=await admin.from("topup_payments").select("id,order_id,utr,status,submitted_at").eq("status","verifying").order("submitted_at",{ascending:false});
  return <main className="mx-auto max-w-6xl px-5 py-12"><p className="text-sm text-violet-300">CONTROL PANEL</p><h1 className="mb-7 mt-1 text-3xl font-black">Admin dashboard</h1><div className="grid gap-4 md:grid-cols-2"><section className="panel p-5"><h2 className="mb-4 text-xl font-bold">Payment proofs awaiting review</h2>{payments?.map(p=><div key={p.id} className="border-t border-[#332743] py-3 text-sm"><b>{p.utr}</b><p className="muted">Order {p.order_id}</p><div className="mt-2 flex gap-2"><form action="/api/v1/admin/payments/approve" method="post"><input type="hidden" name="paymentId" value={p.id}/><button className="btn text-xs">Approve</button></form><form action="/api/v1/admin/payments/reject" method="post"><input type="hidden" name="paymentId" value={p.id}/><button className="btn btn-secondary text-xs">Reject</button></form></div></div>)}{!payments?.length&&<p className="text-sm muted">No payment proofs awaiting review.</p>}</section><section className="panel p-5"><h2 className="mb-4 text-xl font-bold">Recent orders</h2>{orders?.map(o=><div key={o.id} className="border-t border-[#332743] py-3 text-sm"><div className="flex justify-between gap-2"><b>{o.order_number}</b>{formatINR(o.amount_paise)}</div><p className="muted">{o.game} · {o.status}</p></div>)}</section></div><p className="mt-5 text-xs muted">Verify each UTR against your actual bank/UPI records before approval. Approving a payment queues manual fulfillment; it does not mark the game top-up delivered.</p></main>;
}
