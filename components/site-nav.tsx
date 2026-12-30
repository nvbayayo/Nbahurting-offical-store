import Link from "next/link";
import { Gamepad2, BookOpen, ShoppingBag, Shield } from "lucide-react";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#2b223b] bg-[#090812]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 font-black tracking-wide">
          <span className="rounded-xl bg-violet-600 p-2"><Gamepad2 size={20} /></span>
          <span>NBAHURTING <span className="text-violet-400">OFFICIAL</span></span>
        </Link>
        <div className="flex items-center gap-4 text-sm text-[#c8bdd7]">
          <Link href="/games" className="hidden sm:block">Games</Link>
          <Link href="/orders" className="hidden sm:block">My orders</Link>
          <Link href="/api-docs" className="hidden sm:flex items-center gap-1"><BookOpen size={15}/> API</Link>
          <Link href="/login" className="flex items-center gap-1"><Shield size={15}/> Login</Link>
          <Link href="/games" aria-label="Shop"><ShoppingBag size={19}/></Link>
        </div>
      </nav>
    </header>
  );
}
