import Link from "next/link";
import { ArrowLeft, Leaf, ShieldCheck } from "lucide-react";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#f4f6ef] px-5 py-10">
      <div className="mx-auto max-w-xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-forest"><ArrowLeft size={16}/> Back to FoodBridge</Link>
        <div className="mt-8 rounded-[2rem] border border-emerald-950/10 bg-white p-7 shadow-soft sm:p-10">
          <div className="flex items-center gap-2 text-forest"><Leaf/><span className="text-xl font-extrabold">FoodBridge</span></div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[.18em] text-leaf">Join the community</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-forest">Create your account</h1>
          <p className="mt-3 leading-7 text-slate-600">Choose how you want to participate. You can sign in after creating your account.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link href="/register/donor" className="rounded-2xl border border-emerald-900/15 p-5 transition hover:border-leaf hover:bg-emerald-50"><span className="font-bold text-forest">I want to donate food</span><p className="mt-2 text-sm leading-6 text-slate-600">Hotel, restaurant, caterer, event venue or individual.</p></Link>
            <Link href="/register/receiver" className="rounded-2xl border border-emerald-900/15 p-5 transition hover:border-leaf hover:bg-emerald-50"><span className="font-bold text-forest">We need food support</span><p className="mt-2 text-sm leading-6 text-slate-600">NGO, orphanage, ashrama or community organisation.</p></Link>
          </div>
          <div className="mt-7 flex items-start gap-3 rounded-2xl bg-[#f2f6ed] p-4 text-sm leading-6 text-slate-600"><ShieldCheck className="mt-0.5 shrink-0 text-leaf" size={19}/> Receiver organisations will be reviewed by FoodBridge before they can receive donations.</div>
          <p className="mt-7 text-center text-sm text-slate-600">Already registered? <Link href="/login" className="font-bold text-leaf">Log in</Link></p>
          <p className="mt-5 text-center text-xs text-slate-400">Account creation will be connected to Supabase Auth in the backend integration phase.</p>
        </div>
      </div>
    </main>
  );
}
