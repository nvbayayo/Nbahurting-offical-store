import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatINR } from "@/lib/money";

const names: Record<string, string> = {
  "mobile-legends": "Mobile Legends",
  "free-fire": "Free Fire",
  bgmi: "BGMI",
  "clash-of-clans": "Clash of Clans",
};

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!names[slug]) notFound();
  const supabase = await createClient();
  const { data } = await supabase.from("products").select("id,name,price_paise,available").eq("game", slug).eq("available", true).order("sort_order");
  return <main className="mx-auto max-w-5xl px-5 py-12">
    <p className="text-sm text-violet-300">GAME PACKAGES</p><h1 className="mb-2 mt-2 text-3xl font-black">{names[slug]}</h1>
    <p className="mb-8 muted">Select a package. Supplier delivery is not yet enabled.</p>
    {!data?.length ? <div className="panel p-6"><h2 className="font-bold">No packages published yet</h2><p className="mt-2 text-sm muted">An administrator can add packages from the Supabase products table or admin tooling.</p></div> :
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{data.map(p => <div key={p.id} className="panel p-5"><h2 className="font-bold">{p.name}</h2><p className="my-3 text-2xl font-black text-violet-300">{formatINR(p.price_paise)}</p><p className="mb-4 text-xs muted">Package ID: {p.id}</p><Link href={`/checkout?product=${encodeURIComponent(p.id)}`} className="btn w-full">Continue</Link></div>)}</div>}
  </main>;
}
