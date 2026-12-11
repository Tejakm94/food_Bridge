import Link from "next/link";
import { ArrowLeft, Leaf } from "lucide-react";

export default function DonorRegistrationPage() {
  return (
    <main className="min-h-screen bg-[#f4f6ef] px-5 py-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/register" className="inline-flex items-center gap-2 text-sm font-semibold text-forest"><ArrowLeft size={16}/> Choose account type</Link>
        <section className="mt-8 rounded-[2rem] border border-emerald-950/10 bg-white p-7 shadow-soft sm:p-10">
          <div className="flex items-center gap-2 text-forest"><Leaf/><span className="text-xl font-extrabold">FoodBridge</span></div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[.18em] text-leaf">Donor registration</p>
          <h1 className="mt-2 text-3xl font-bold text-forest">Start sharing surplus food</h1>
          <p className="mt-3 leading-7 text-slate-600">Register your business or yourself to make available food visible to eligible receiving organisations.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">Donor type<select className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal"><option>Hotel / Restaurant</option><option>Convention hall / Caterer</option><option>Event organiser</option><option>Individual</option><option>Other</option></select></label>
            <label className="text-sm font-semibold text-slate-700">Organisation / full name<input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Enter name"/></label>
            <label className="text-sm font-semibold text-slate-700">Contact person<input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Contact person"/></label>
            <label className="text-sm font-semibold text-slate-700">Mobile number<input type="tel" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="+91"/></label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Email address<input type="email" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="you@example.com"/></label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Pickup address<input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Street, area, city, Karnataka"/></label>
          </div>
          <p className="mt-6 rounded-xl bg-[#f2f6ed] p-4 text-sm leading-6 text-slate-600">The next step will add password setup, location capture, consent and Supabase account creation.</p>
          <button type="button" disabled className="mt-6 w-full rounded-full bg-forest px-6 py-3.5 font-bold text-white opacity-60">Registration integration pending</button>
        </section>
      </div>
    </main>
  );
}
