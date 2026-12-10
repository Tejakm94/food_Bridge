import { useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, ChevronDown,
  CircleHelp, Clock3, HandHeart, Heart, Leaf, MapPin, Menu, Package,
  Search, ShieldCheck, Sparkles, Users, Utensils, X
} from "lucide-react";

type Food = { title: string; donor: string; location: string; quantity: string; time: string; category: string; image: string; tag: string };
const foodItems: Food[] = [
  { title: "Freshly prepared lunch boxes", donor: "Green Leaf Kitchen", location: "Indiranagar, Bengaluru", quantity: "35 meals", time: "Ready by 1:30 PM", category: "Meals", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85", tag: "Fresh today" },
  { title: "Seasonal fruits & bananas", donor: "Daily Harvest Market", location: "Jayanagar, Bengaluru", quantity: "18 kg", time: "Pickup before 5 PM", category: "Produce", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=85", tag: "Fresh produce" },
  { title: "Packed dinner portions", donor: "Annapoorna Caterers", location: "HSR Layout, Bengaluru", quantity: "50 meals", time: "Ready by 7:00 PM", category: "Meals", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85", tag: "Community share" }
];

function App() {
  const [activeTab, setActiveTab] = useState("All food");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<"donate" | "receive" | "login" | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");
  const tabs = ["All food", "Meals", "Produce"];
  const filtered = useMemo(() => foodItems.filter(item =>
    (activeTab === "All food" || item.category === activeTab) &&
    (item.title + item.donor + item.location).toLowerCase().includes(search.toLowerCase())
  ), [activeTab, search]);

  const openModal = (type: "donate" | "receive" | "login") => { setModal(type); setMobileMenu(false); };
  const submitDemo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setModal(null);
    setNotice("Thanks for your interest! Account and API integration will be enabled in the next build.");
  };

  return (
    <div className="app-shell">
      <div className="top-strip"><span><Sparkles size={14}/> Good food deserves a good destination.</span><span className="top-right">A little sharing can make a big difference <Heart size={13} fill="currentColor"/></span></div>
      <header className="navbar">
        <a className="brand" href="#home" aria-label="FoodBridge home"><span className="brand-mark"><Leaf size={23}/></span><span>food<span className="brand-green">bridge</span><small>SHARE FOOD. SHARE HOPE.</small></span></a>
        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a href="#how" onClick={() => setMobileMenu(false)}>How it works</a>
          <a href="#available" onClick={() => setMobileMenu(false)}>Find food</a>
          <a href="#impact" onClick={() => setMobileMenu(false)}>Our mission</a>
          <button className="nav-mobile-action" onClick={() => openModal("login")}>Log in</button>
        </nav>
        <div className="nav-actions"><button className="login-btn" onClick={() => openModal("login")}>Log in</button><button className="nav-cta" onClick={() => openModal("donate")}>Donate food <ArrowUpRight size={16}/></button></div>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> FOOD CONNECTS US ALL</div>
            <h1>Good food.<br/><em>Good hearts.</em><br/>A better tomorrow.</h1>
            <p className="hero-lead">Bridging the gap between surplus food and hungry hearts. Give your extra food a purpose, and help nourish a community.</p>
            <div className="hero-buttons"><button className="primary-btn" onClick={() => openModal("donate")}>I have food to share <ArrowUpRight size={18}/></button><button className="secondary-btn" onClick={() => openModal("receive")}>We need food <ArrowRight size={17}/></button></div>
            <div className="hero-proof"><div className="avatar-stack"><span>R</span><span>M</span><span>A</span><span>S</span></div><div><strong>Small acts. Lasting impact.</strong><small>Join a growing circle of food sharers.</small></div></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=90" alt="A colourful freshly prepared meal shared at a table"/></div>
            <div className="photo-note"><span className="note-icon"><HandHeart size={19}/></span><span><strong>Share a meal,</strong><small>change someone's day.</small></span></div>
            <div className="floating-leaf leaf-one"><Leaf size={26}/></div><div className="floating-leaf leaf-two"><Leaf size={17}/></div>
            <div className="hero-caption"><span className="caption-line"/> <span>FROM EXTRA TO ENOUGH</span></div>
          </div>
          <div className="hero-bottom"><span>01 / 03</span><div className="hero-progress"><i/></div><span>MADE FOR THE COMMUNITY</span></div>
        </section>

        <section className="impact-band" id="impact">
          <div className="impact-intro"><span className="section-kicker">WHY FOODBRIDGE</span><h2>Let's make sure<br/>good food goes further.</h2></div>
          <div className="impact-item"><span className="impact-icon"><Utensils size={21}/></span><strong>Less food wasted</strong><p>Give surplus food a second chance to nourish.</p></div>
          <div className="impact-item"><span className="impact-icon"><Users size={21}/></span><strong>More people supported</strong><p>Connect local communities with food support.</p></div>
          <div className="impact-item"><span className="impact-icon"><Heart size={21}/></span><strong>Stronger communities</strong><p>Turn everyday kindness into shared impact.</p></div>
        </section>

        <section className="how-section" id="how">
          <div className="section-heading"><div><span className="section-kicker">A SIMPLE WAY TO DO GOOD</span><h2>Good things happen<br/>when we <em>come together.</em></h2></div><p>Whether you have food to give or people to feed, there's a place for you here.</p></div>
          <div className="steps-grid">
            <article className="step-card"><span className="step-number">01</span><span className="step-icon"><Package size={23}/></span><h3>Share what you have</h3><p>Donors list surplus meals or groceries, with quantity, pickup time and location.</p><a href="#available" onClick={() => openModal("donate")}>Become a donor <ArrowUpRight size={15}/></a></article>
            <article className="step-card featured-step"><span className="step-number">02</span><span className="step-icon"><MapPin size={23}/></span><h3>Find the right match</h3><p>FoodBridge helps connect available food with nearby organisations that need it.</p><a href="#available">Explore available food <ArrowUpRight size={15}/></a></article>
            <article className="step-card"><span className="step-number">03</span><span className="step-icon"><HandHeart size={23}/></span><h3>Deliver with care</h3><p>Coordinate a pickup, confirm delivery and make every contribution count.</p><a href="#available" onClick={() => openModal("receive")}>Register as a receiver <ArrowUpRight size={15}/></a></article>
          </div>
        </section>

        <section className="food-section" id="available">
          <div className="food-heading"><div><span className="section-kicker">COMMUNITY FOOD BOARD</span><h2>Food looking for<br/><em>a new home.</em></h2></div><a className="text-link" href="#available" onClick={() => setNotice("Food board preview uses sample listings. Live listings will load from the backend.")}>View all listings <ArrowUpRight size={17}/></a></div>
          <div className="food-toolbar"><div className="tabs">{tabs.map(tab => <button key={tab} className={activeTab === tab ? "tab active" : "tab"} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div><label className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search food or location"/></label></div>
          <div className="food-grid">{filtered.map((food, index) => <article className="food-card" key={food.title}><div className="food-image"><img src={food.image} alt={food.title}/><span className="food-tag"><span/> {food.tag}</span><button className="heart-btn" aria-label="Save listing" onClick={() => setNotice("Sign in to save food listings.")}><Heart size={17}/></button></div><div className="food-card-body"><div className="food-donor"><span className="donor-avatar">{food.donor.charAt(0)}</span><span>{food.donor}</span><BadgeCheck size={15} className="verified-icon"/></div><h3>{food.title}</h3><div className="food-meta"><span><MapPin size={14}/>{food.location}</span><span><Package size={14}/>{food.quantity}</span><span><Clock3 size={14}/>{food.time}</span></div><button className="claim-btn" onClick={() => openModal("receive")}>I'm interested <ArrowUpRight size={16}/></button></div></article>)}</div>
          {filtered.length === 0 && <div className="empty-state">No matching listings. Try another search.</div>}
          <p className="sample-note">Illustrative sample listings for preview. Availability and pickup details must be confirmed with the donor.</p>
        </section>

        <section className="trust-section"><div className="trust-mark"><ShieldCheck size={30}/></div><div><span className="section-kicker">SAFETY & TRUST</span><h2>Good food. Responsible sharing.</h2><p>Organisations will be reviewed before being marked as verified. Food details, handling and pickup arrangements should always be confirmed before collection.</p></div><a href="#how">Our approach <ArrowUpRight size={16}/></a></section>
        <section className="closing-cta"><div className="closing-leaf"><Leaf size={33}/></div><span className="section-kicker">THERE'S ROOM AT THE TABLE</span><h2>Be part of something<br/><em>good.</em></h2><p>One extra meal can mean a lot to someone. Let's make sharing easier.</p><div><button className="light-btn" onClick={() => openModal("donate")}>Start donating <ArrowUpRight size={17}/></button><button className="outline-light-btn" onClick={() => openModal("receive")}>Register your organisation</button></div></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Leaf size={22}/></span><span>food<span className="brand-green">bridge</span><small>SHARE FOOD. SHARE HOPE.</small></span></a><p>Making food sharing feel human, local and easy.</p><div className="footer-links"><a href="#how">How it works</a><a href="#available">Food board</a><a href="#impact">Our mission</a><button onClick={() => openModal("login")}>Account</button></div><span className="copyright">© 2026 FoodBridge. Made with care.</span></footer>

      {notice && <div className="toast" role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={16}/></button></div>}
      {modal && <div className="modal-backdrop" onClick={() => setModal(null)}><div className="modal" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setModal(null)} aria-label="Close"><X/></button><span className="section-kicker">{modal === "login" ? "WELCOME BACK" : modal === "donate" ? "MAKE A DIFFERENCE" : "COMMUNITY SUPPORT"}</span><h2>{modal === "login" ? "Welcome to FoodBridge." : modal === "donate" ? "Share food. Share hope." : "Let's get your community support."}</h2><p>{modal === "login" ? "Sign-in will be connected when authentication APIs are ready." : "This is a frontend preview. Your details won't be submitted to a server yet."}</p><form onSubmit={submitDemo}><label>Your name<input required placeholder="Enter your name"/></label><label>Email address<input required type="email" placeholder="you@example.com"/></label>{modal !== "login" && <label>{modal === "donate" ? "Business / donor name" : "Organisation name"}<input required placeholder={modal === "donate" ? "Your restaurant or business" : "Your NGO or ashrama"}/></label>}<button className="primary-btn modal-submit" type="submit">{modal === "login" ? "Continue" : "Continue"} <ArrowUpRight size={17}/></button></form><div className="modal-foot"><ShieldCheck size={15}/> Your information stays private in this preview.</div></div></div>}
      <button className="help-button" aria-label="Help" onClick={() => setNotice("Need help? Contact the FoodBridge team once support details are configured.")}><CircleHelp size={20}/></button>
    </div>
  );
}

export default App;