import Link from "next/link";
import { ArrowLeft, Leaf, ShieldCheck } from "lucide-react";

export default function ReceiverRegistrationPage() {
  return (
    <main className="min-h-screen bg-[#f4f6ef] px-5 py-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/register" className="inline-flex items-center gap-2 text-sm font-semibold text-forest"><ArrowLeft size={16}/> Choose account type</Link>
        <section className="mt-8 rounded-[2rem] border border-emerald-950/10 bg-white p-7 shadow-soft sm:p-10">
          <div className="flex items-center gap-2 text-forest"><Leaf/><span className="text-xl font-extrabold">FoodBridge</span></div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[.18em] text-leaf">Receiver registration</p>
          <h1 className="mt-2 text-3xl font-bold text-forest">Tell us about your organisation</h1>
          <p className="mt-3 leading-7 text-slate-600">Verified organisations can post food requirements and receive suitable donations.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">Organisation type<select className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal"><option>Anathashrama / Orphanage</option><option>NGO</option><option>Ashram</option><option>Old-age home</option><option>Community organisation</option><option>Other</option></select></label>
            <label className="text-sm font-semibold text-slate-700">Organisation name<input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Registered organisation name"/></label>
            <label className="text-sm font-semibold text-slate-700">Contact person<input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Authorised representative"/></label>
            <label className="text-sm font-semibold text-slate-700">Mobile number<input type="tel" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="+91"/></label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Email address<input type="email" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="organisation@example.org"/></label>
            <label className="text-sm font-semibold text-slate-700">District<select className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal"><option>Select district</option><option>Bengaluru Urban</option><option>Mysuru</option><option>Mandya</option><option>Udupi</option><option>Dakshina Kannada</option><option>Other Karnataka district</option></select></label>
            <label className="text-sm font-semibold text-slate-700">People supported<input type="number" min="1" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Approximate beneficiary count"/></label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Organisation address<textarea rows={3} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Full address in Karnataka"/></label>
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#f2f6ed] p-4 text-sm leading-6 text-slate-600"><ShieldCheck className="mt-0.5 shrink-0 text-leaf" size={19}/> Organisation documents and location verification will be required. Receiver access stays pending until an administrator approves the organisation.</div>
          <button type="button" disabled className="mt-6 w-full rounded-full bg-forest px-6 py-3.5 font-bold text-white opacity-60">Registration integration pending</button>
        </section>
      </div>
    </main>
  );
}
