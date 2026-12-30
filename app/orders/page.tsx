import Link from "next/link";
import { getUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { formatINR } from "@/lib/money";

export default async function OrdersPage() {
  const user = await getUser();
  if (!user) return <main className="mx-auto max-w-4xl px-5 py-14"><div className="panel p-6">Please <Link className="text-violet-300" href="/login">sign in</Link> to view your orders.</div></main>;
  const supabase = await createClient();
  const { data } = await supabase.from("topup_orders").select("id,order_number,game,amount_paise,status,created_at").eq("user_id",user.id).order("created_at",{ascending:false});
  return <main className="mx-auto max-w-4xl px-5 py-12"><h1 className="mb-6 text-3xl font-black">My orders</h1><div className="space-y-3">{data?.map(o=><div key={o.id} className="panel flex flex-wrap items-center justify-between gap-3 p-5"><div><b>{o.order_number}</b><p className="mt-1 text-sm muted">{o.game} · {new Date(o.created_at).toLocaleString("en-IN")}</p></div><div className="text-right"><b>{formatINR(o.amount_paise)}</b><p className="mt-1 text-xs text-violet-300">{o.status}</p></div></div>)}</div>{!data?.length && <div className="panel p-6 muted">No orders yet.</div>}</main>;
}
