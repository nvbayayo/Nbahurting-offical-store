import Link from "next/link";
import { getUser } from "@/lib/auth";
export default async function AccountPage() {
  const user = await getUser();
  if (!user) return <main className="mx-auto max-w-3xl px-5 py-16"><div className="panel p-7"><h1 className="text-2xl font-bold">Your account</h1><p className="mt-2 muted">Sign in to access your account.</p><Link href="/login" className="btn mt-5">Login</Link></div></main>;
  return <main className="mx-auto max-w-3xl px-5 py-16"><div className="panel p-7"><h1 className="text-2xl font-black">Your account</h1><p className="mt-2 muted">{user.email}</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/orders" className="btn">My orders</Link><Link href="/games" className="btn btn-secondary">Shop games</Link></div></div></main>;
}
