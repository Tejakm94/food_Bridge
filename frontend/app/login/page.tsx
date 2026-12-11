import Link from "next/link";
import { ArrowLeft, Leaf, LockKeyhole } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#f4f6ef] px-5 py-10">
      <div className="mx-auto max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-forest"><ArrowLeft size={16}/> Back to FoodBridge</Link>
        <div className="mt-8 rounded-[2rem] border border-emerald-950/10 bg-white p-8 shadow-soft sm:p-10">
          <div className="flex items-center gap-2 text-forest"><Leaf/><span className="text-xl font-extrabold">FoodBridge</span></div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[.18em] text-leaf">Welcome back</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-forest">Log in to your account</h1>
          <p className="mt-3 leading-7 text-slate-600">Access your donor, receiver or authorised admin workspace.</p>
          <form className="mt-8 space-y-4">
            <label className="block text-sm font-semibold text-slate-700">Email address<input type="email" autoComplete="email" placeholder="you@example.com" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-leaf focus:ring-2 focus:ring-emerald-100"/></label>
            <label className="block text-sm font-semibold text-slate-700">Password<input type="password" autoComplete="current-password" placeholder="Enter your password" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-leaf focus:ring-2 focus:ring-emerald-100"/></label>
            <button type="button" disabled className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 font-bold text-white opacity-60"><LockKeyhole size={17}/> Authentication setup pending</button>
          </form>
          <p className="mt-7 text-center text-sm text-slate-600">New to FoodBridge? <Link href="/register" className="font-bold text-leaf">Create an account</Link></p>
          <p className="mt-5 text-center text-xs text-slate-400">Login is a visual placeholder until Supabase Auth is configured.</p>
        </div>
      </div>
    </main>
  );
}
