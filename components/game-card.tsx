import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function GameCard({ title, description, slug, emoji }: { title: string; description: string; slug: string; emoji: string }) {
  return <Link href={`/games/${slug}`} className="panel group p-5 transition hover:-translate-y-1 hover:border-violet-500">
    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15 text-3xl">{emoji}</div>
    <div className="flex items-center justify-between"><h3 className="text-lg font-bold">{title}</h3><ArrowUpRight size={18} className="text-violet-300"/></div>
    <p className="mt-2 text-sm muted">{description}</p>
  </Link>;
}
