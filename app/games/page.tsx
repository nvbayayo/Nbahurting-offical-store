import { GameCard } from "@/components/game-card";
export default function GamesPage() {
  return <main className="mx-auto max-w-6xl px-5 py-12">
    <p className="text-sm font-semibold text-violet-300">CATALOGUE</p><h1 className="mb-7 mt-2 text-3xl font-black">Choose a game</h1>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <GameCard title="Mobile Legends" description="Diamonds and passes" slug="mobile-legends" emoji="💎"/>
      <GameCard title="Free Fire" description="Diamond packages" slug="free-fire" emoji="🔥"/>
      <GameCard title="BGMI" description="UC packages" slug="bgmi" emoji="🎯"/>
      <GameCard title="Clash of Clans" description="Game credits" slug="clash-of-clans" emoji="⚔️"/>
    </div>
  </main>;
}
