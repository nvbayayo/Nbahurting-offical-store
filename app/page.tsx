import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, BookOpen } from "lucide-react";
import { GameCard } from "@/components/game-card";

export default function HomePage() {
  return <main className="mx-auto max-w-6xl px-5">
    <section className="relative my-8 overflow-hidden rounded-3xl border border-violet-900/60 bg-gradient-to-br from-[#24113d] via-[#130e20] to-[#090812] px-7 py-16 sm:px-12">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl"/>
      <p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-violet-300">Official gaming store</p>
      <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">RECHARGE.<br/><span className="text-violet-400">PLAY. DOMINATE.</span></h1>
      <p className="mt-5 max-w-xl text-[#c2b5d1]">Explore gaming recharge packages and track your orders in one place.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/games" className="btn">Explore games <ArrowRight size={17}/></Link>
        <Link href="/api-docs" className="btn btn-secondary"><BookOpen size={17}/> API documentation</Link>
      </div>
      <div className="mt-12 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-black/20 p-4"><ShieldCheck className="mb-2 text-violet-300"/><b>Order transparency</b><p className="mt-1 text-xs muted">Track order and payment status.</p></div>
        <div className="rounded-xl bg-black/20 p-4"><Zap className="mb-2 text-violet-300"/><b>Simple checkout</b><p className="mt-1 text-xs muted">UPI payment proof submission.</p></div>
        <div className="rounded-xl bg-black/20 p-4"><BookOpen className="mb-2 text-violet-300"/><b>Developer API</b><p className="mt-1 text-xs muted">Integrated OpenAPI reference.</p></div>
      </div>
    </section>
    <section className="py-8">
      <div className="mb-5"><p className="text-sm font-semibold text-violet-300">GAME CATALOGUE</p><h2 className="mt-1 text-2xl font-bold">Choose your game</h2></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GameCard title="Mobile Legends" description="Diamonds and passes" slug="mobile-legends" emoji="💎"/>
        <GameCard title="Free Fire" description="Diamond packages" slug="free-fire" emoji="🔥"/>
        <GameCard title="BGMI" description="UC packages" slug="bgmi" emoji="🎯"/>
        <GameCard title="Clash of Clans" description="Game credit packages" slug="clash-of-clans" emoji="⚔️"/>
      </div>
      <p className="mt-5 text-xs muted">Supplier delivery is currently disabled. Products and orders are configurable; no automatic recharge will be claimed until a real supplier is integrated.</p>
    </section>
  </main>;
}
