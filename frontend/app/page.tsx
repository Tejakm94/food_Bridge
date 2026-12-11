import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock3, HeartHandshake, MapPin, PackageCheck, ShieldCheck, Utensils, Users, Leaf, HandHeart } from "lucide-react";

const steps = [
  { number: "01", title: "Share what you have", text: "Donors list surplus meals, quantity, preparation time and pickup location." },
  { number: "02", title: "Match with real needs", text: "FoodBridge prioritises verified organisations with open requests and suitable capacity." },
  { number: "03", title: "Track every hand-off", text: "Pickup and receipt are confirmed with time, location and a secure delivery code." }
];

const audiences = [
  { icon: Utensils, title: "I have surplus food", text: "For hotels, restaurants, caterers, convention halls and individuals.", href: "/register?role=donor", action: "Register as a donor" },
  { icon: HandHeart, title: "We need food support", text: "For verified NGOs, orphanages, ashramas and community organisations.", href: "/register?role=receiver", action: "Register as a receiver" }
];

export default function HomePage() {
  return (
    <main>
      <header className="sticky top-0 z-30 border-b border-emerald-950/10 bg-[#fbfaf6]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest text-white"><Leaf size={21} /></span>
            <span className="text-xl font-extrabold tracking-tight text-forest">FoodBridge</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#how-it-works" className="hover:text-forest">How it works</a>
            <a href="#our-mission" className="hover:text-forest">Our mission</a>
            <a href="#join-us" className="hover:text-forest">Get involved</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-forest hover:bg-emerald-900/5 sm:inline-flex">Log in</Link>
            <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#103b2b]">Join FoodBridge <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-[#f0f3e9]">
        <div className="absolute inset-0 -z-10">
          <Image src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2200&q=85" alt="Freshly prepared food ready to be shared" fill priority className="object-cover object-center" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102f24]/95 via-[#153d2e]/85 to-[#153d2e]/30" />
        </div>
        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
          <div className="max-w-2xl text-white">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-emerald-50 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-lime-300"/> A community-powered food rescue network
            </div>
            <h1 className="text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">Good food deserves <span className="text-[#c7e6a5]">a second</span> destination.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-emerald-50/85">We connect surplus food from businesses and events with verified organisations supporting people across Karnataka.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/register?role=donor" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d6edb7] px-7 py-4 text-sm font-bold text-forest transition hover:bg-white">Donate food <ArrowRight size={17}/></Link>
              <Link href="/register?role=receiver" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20">Request food <HeartHandshake size={17}/></Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/80">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={17}/> Verified organisations</span>
              <span className="inline-flex items-center gap-2"><MapPin size={17}/> Location-aware matching</span>
              <span className="inline-flex items-center gap-2"><PackageCheck size={17}/> Confirmed hand-offs</span>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="ml-auto max-w-sm rounded-[2rem] border border-white/30 bg-white/95 p-6 shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between"><span className="text-sm font-bold text-forest">A little help goes a long way</span><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-leaf">Our promise</span></div>
              <div className="my-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#f2f5ec] p-4"><Utensils className="text-leaf"/><p className="mt-5 text-2xl font-bold text-forest">Share</p><p className="mt-1 text-xs leading-5 text-slate-500">Safe surplus food, not waste.</p></div>
                <div className="rounded-2xl bg-[#f2f5ec] p-4"><Users className="text-leaf"/><p className="mt-5 text-2xl font-bold text-forest">Connect</p><p className="mt-1 text-xs leading-5 text-slate-500">People and verified local needs.</p></div>
              </div>
              <div className="rounded-2xl bg-forest p-5 text-white"><p className="text-sm text-emerald-100">Every successful delivery begins with</p><p className="mt-1 text-2xl font-bold">one thoughtful action.</p><div className="mt-4 flex items-center gap-2 text-xs text-emerald-100"><CheckCircle2 size={15}/> Accountable from pickup to receipt</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="our-mission" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-leaf">Why FoodBridge</p><h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-forest sm:text-5xl">Less food wasted.<br/>More communities cared for.</h2></div>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">Good food can be left over after a busy service, a celebration or an event. FoodBridge aims to make responsible redistribution easier by connecting available food with genuine, timely requests.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[{icon:HeartHandshake,title:"Dignity first",text:"A respectful connection between food donors and organisations serving their communities."},{icon:ShieldCheck,title:"Trust by design",text:"Organisation verification, clear permissions and a record of every confirmed hand-off."},{icon:MapPin,title:"Local impact",text:"Location-aware matching helps find suitable nearby requests and reduce avoidable travel."}].map((item)=>{const Icon=item.icon;return <article key={item.title} className="rounded-3xl border border-emerald-950/10 bg-white p-7 shadow-soft"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#edf4e8] text-leaf"><Icon size={23}/></span><h3 className="mt-6 text-xl font-bold text-forest">{item.title}</h3><p className="mt-3 leading-7 text-slate-600">{item.text}</p></article>})}
        </div>
      </section>

      <section id="how-it-works" className="bg-[#eef3e9] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[.2em] text-leaf">Simple, thoughtful, traceable</p><h2 className="mt-4 text-4xl font-bold tracking-tight text-forest sm:text-5xl">From surplus to shared.</h2><p className="mt-5 leading-7 text-slate-600">A clear process helps the right food reach the right organisation at the right time.</p></div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">{steps.map((step)=><article key={step.number} className="rounded-3xl bg-white p-8 shadow-sm"><p className="text-sm font-bold tracking-[.15em] text-leaf">{step.number}</p><h3 className="mt-6 text-xl font-bold text-forest">{step.title}</h3><p className="mt-3 leading-7 text-slate-600">{step.text}</p></article>)}</div>
        </div>
      </section>

      <section id="join-us" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="text-center"><p className="text-xs font-bold uppercase tracking-[.2em] text-leaf">Be part of the bridge</p><h2 className="mt-4 text-4xl font-bold tracking-tight text-forest sm:text-5xl">There is a place for you here.</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">Whether you have food to share or a community to support, start by creating an account.</p></div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">{audiences.map((item)=>{const Icon=item.icon;return <article key={item.title} className="flex flex-col rounded-[2rem] border border-emerald-950/10 bg-white p-8 shadow-soft sm:p-10"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#edf4e8] text-leaf"><Icon size={26}/></span><h3 className="mt-7 text-2xl font-bold text-forest">{item.title}</h3><p className="mt-3 flex-1 leading-7 text-slate-600">{item.text}</p><Link href={item.href} className="mt-8 inline-flex items-center gap-2 font-bold text-leaf hover:text-forest">{item.action}<ArrowRight size={17}/></Link></article>})}</div>
      </section>

      <section className="px-5 pb-20 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-[2rem] bg-forest px-8 py-12 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#c7e6a5]">Start with one meal</p><h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Let good food find the people who need it.</h2></div><Link href="/register" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#d6edb7] px-7 py-4 text-sm font-bold text-forest hover:bg-white">Create your account <ArrowUpRight size={17}/></Link></div></section>

      <footer className="border-t border-emerald-950/10 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8"><div className="flex items-center gap-2 font-bold text-forest"><span className="grid h-8 w-8 place-items-center rounded-xl bg-forest text-white"><Leaf size={17}/></span>FoodBridge</div><p>Connecting surplus food with communities across Karnataka.</p><p>© {new Date().getFullYear()} FoodBridge. Built with care.</p></div></footer>
    </main>
  );
}
