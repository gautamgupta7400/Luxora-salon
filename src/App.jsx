import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Menu, X, Scissors, Sparkles, Flower2,
  Heart, Clock3, Star, Instagram, Phone, MapPin, CalendarDays,
  ChevronDown, Check, Play, Gem, Crown, WandSparkles, UserRound, Mail, LockKeyhole, LogOut, LayoutDashboard, CalendarCheck, Users, TrendingUp
} from "lucide-react";

const photos = {
  hero: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2200&q=90",
  hair: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85",
  color: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85",
  spa: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85",
  beard: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85",
  facial: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85",
  nails: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
  stylist1: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85",
  stylist2: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85",
  stylist3: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85",
  stylist4: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=85",
  gallery1: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85",
  gallery2: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85",
  gallery3: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85",
  gallery4: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85",
  galleryFallback: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85"
};

const services = [
  { id: 1, name: "Signature Haircut", category: "Hair", price: "₹699", time: "45 min", image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85", detail: "A tailored cut, finished with a polished blow-dry." },
  { id: 2, name: "Balayage & Colour", category: "Hair", price: "₹2,499", time: "120 min", image: photos.color, detail: "Dimensional colour blended to suit your look." },
  { id: 3, name: "The Hair Ritual", category: "Spa", price: "₹1,299", time: "60 min", image: photos.spa, detail: "A restorative scalp and hair treatment." },
  { id: 4, name: "Beard Sculpt", category: "Grooming", price: "₹499", time: "30 min", image: photos.beard, detail: "Precision shaping and a clean, considered finish." },
  { id: 5, name: "Glow Facial", category: "Skin", price: "₹1,499", time: "60 min", image: photos.facial, detail: "A refreshing facial ritual for a healthy glow." },
  { id: 6, name: "Nail Atelier", category: "Skin", price: "₹899", time: "45 min", image: photos.nails, detail: "A neat manicure with your choice of finish." }
];

const stylists = [
  { name: "Aarav Mehta", role: "Creative Director · Hair", years: "9 years", rating: "4.9", image: photos.stylist1 },
  { name: "Riya Desai", role: "Colour & Beauty Expert", years: "7 years", rating: "4.9", image: photos.stylist2 },
  { name: "Kabir Shah", role: "Grooming Specialist", years: "8 years", rating: "4.8", image: photos.stylist3 },
  { name: "Mira Kapoor", role: "Skin & Nail Artist", years: "6 years", rating: "4.9", image: photos.stylist4 }
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

function SectionHeading({ eyebrow, title, italic, text, light = false }) {
  return <motion.div className={`section-heading ${light ? "light" : ""}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title} <em>{italic}</em></h2>
    {text && <p>{text}</p>}
  </motion.div>;
}


function AuthScreen({ onLogin, onBack }) {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const fillDemo = (type) => {
    setRole(type);
    setMode("login");
    setEmail(type === "admin" ? "admin@luxora.com" : "guest@luxora.com");
    setPassword(type === "admin" ? "LuxoraAdmin123" : "LuxoraGuest123");
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (mode === "signup") {
      if (password.length < 6) return setError("Password must be at least 6 characters.");
      onLogin({ name: name || "LUXORA Guest", email, role: "customer" });
      return;
    }
    const isAdmin = email.toLowerCase() === "admin@luxora.com" && password === "LuxoraAdmin123";
    const isGuest = email.toLowerCase() === "guest@luxora.com" && password === "LuxoraGuest123";
    if (!isAdmin && !isGuest) return setError("Demo login details match nahi hue. Please use one of the demo autofill buttons.");
    onLogin({ name: isAdmin ? "LUXORA Admin" : "Aarav Sharma", email, role: isAdmin ? "admin" : "customer" });
  };

  return <div className="auth-page auth-page-premium">
    <div className="auth-backdrop"/>
    <button className="auth-back" onClick={onBack}>← Back to website</button>
    <div className="auth-layout">
      <aside className="auth-editorial">
        <div className="auth-editorial-image"/>
        <div className="auth-editorial-overlay"/>
        <div className="auth-editorial-content">
          <div className="auth-brand"><span className="brand-mark">L</span><span className="brand-name">LUXORA<small>UNISEX SALON & STUDIO</small></span></div>
          <span className="auth-editorial-kicker">A MORE PERSONAL KIND OF LUXURY</span>
          <h2>Make time<br/>for <em>yourself.</em></h2>
          <p>Thoughtful beauty. Considered details.<br/>An experience that feels entirely yours.</p>
          <div className="auth-editorial-foot"><span/> THE LUXORA EXPERIENCE <b>EST. 2020</b></div>
        </div>
      </aside>
      <section className="auth-card auth-card-premium">
        <span className="eyebrow">{mode === "login" ? "WELCOME BACK" : "JOIN THE LUXORA CIRCLE"}</span>
        <h1>{mode === "login" ? <>Your moment<br/><em>starts here.</em></> : <>Create your<br/><em>account.</em></>}</h1>
        <p className="auth-subtitle">{mode === "login" ? "Sign in to manage your visits and discover your personal salon experience." : "Create an account to keep your salon visits together."}</p>
        <div className="auth-tabs"><button className={mode === "login" ? "active" : ""} onClick={() => {setMode("login");setError("");}}>Sign in</button><button className={mode === "signup" ? "active" : ""} onClick={() => {setMode("signup");setError("");}}>Create account</button></div>
        <form className="auth-form" onSubmit={submit}>
          {mode === "signup" && <label>Full name<div className="auth-input"><UserRound size={19}/><input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required/></div></label>}
          <label>Email address<div className="auth-input"><Mail size={19}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" required/></div></label>
          <label>Password<div className="auth-input"><LockKeyhole size={19}/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password" required minLength={6}/></div></label>
          {error && <div className="auth-error">{error}</div>}
          <button className="btn btn-primary auth-submit" type="submit">{mode === "login" ? "Sign in to LUXORA" : "Create my account"}<ArrowUpRight size={19}/></button>
        </form>
        {mode === "login" && <div className="demo-login"><div className="demo-heading"><span className="demo-label">QUICK ACCESS</span><span className="demo-hint">Choose a demo account to autofill</span></div><div className="demo-login-grid">
          <button onClick={()=>fillDemo("customer")}><span className="demo-icon"><UserRound size={19}/></span><span><b>Customer demo</b><small>guest@luxora.com</small></span><ArrowUpRight size={17}/></button>
          <button onClick={()=>fillDemo("admin")}><span className="demo-icon"><LayoutDashboard size={19}/></span><span><b>Admin demo</b><small>admin@luxora.com</small></span><ArrowUpRight size={17}/></button>
        </div><p>Demo access is for preview only. No real authentication or server is connected.</p></div>}
        <div className="auth-card-footer"><span>YOUR STYLE. YOUR IDENTITY. YOUR LUXURY.</span><span>SECURE DEMO ACCESS</span></div>
      </section>
    </div>
  </div>;
}

function DemoDashboard({ user, onLogout, onWebsite }) {
  const admin = user.role === "admin";
  return <div className="dashboard-shell">
    <aside className="dashboard-sidebar"><a className="brand" href="#dashboard"><span className="brand-mark">L</span><span className="brand-name">LUXORA<small>STUDIO PORTAL</small></span></a><div className="dash-nav-label">WORKSPACE</div><a className="dash-nav active"><LayoutDashboard size={17}/> Overview</a><a className="dash-nav"><CalendarCheck size={17}/> {admin ? "Appointments" : "My appointments"}</a><a className="dash-nav"><Users size={17}/> {admin ? "Customers" : "My profile"}</a><div className="dash-side-bottom"><button onClick={onWebsite}>← View website</button><button onClick={onLogout}><LogOut size={16}/> Sign out</button></div></aside>
    <main className="dashboard-main"><header className="dash-top"><div><span className="eyebrow">LUXORA STUDIO PORTAL</span><h1>Good to see you, <em>{user.name.split(" ")[0]}.</em></h1></div><div className="dash-user"><span>{user.name.slice(0,1)}</span><div><b>{user.name}</b><small>{admin ? "Administrator" : "Guest account"}</small></div></div></header>
      <div className="dash-welcome"><div><span className="eyebrow">{admin ? "ADMIN OVERVIEW" : "YOUR LUXORA SPACE"}</span><h2>{admin ? "Your studio at a glance." : "Your next little refresh awaits."}</h2><p>{admin ? "A preview of the salon management dashboard using sample data." : "Keep track of your visits and find your next favourite ritual."}</p></div><button className="btn btn-primary" onClick={onWebsite}>Explore salon <ArrowUpRight size={16}/></button></div>
      <section className="dash-stats"><article><span><CalendarCheck/></span><small>{admin ? "Today's appointments" : "Upcoming appointments"}</small><strong>{admin ? "18" : "1"}</strong><em>{admin ? "+12% from last week" : "Next visit · 20 Dec, 11:00 AM"}</em></article><article><span><Users/></span><small>{admin ? "Total customers" : "Visits completed"}</small><strong>{admin ? "1,248" : "4"}</strong><em>{admin ? "Returning guest community" : "Your LUXORA journey"}</em></article><article><span><TrendingUp/></span><small>{admin ? "Monthly revenue" : "Loyalty points"}</small><strong>{admin ? "₹2.85L" : "240"}</strong><em>{admin ? "Sample dashboard figure" : "Redeem on your next visit"}</em></article></section>
      <section className="dash-content-grid"><article className="dash-panel"><div className="dash-panel-head"><div><span className="eyebrow">{admin ? "STUDIO SCHEDULE" : "YOUR BOOKINGS"}</span><h3>{admin ? "Today's appointments" : "Upcoming visit"}</h3></div><span className="status-pill">{admin ? "LIVE DEMO" : "CONFIRMED DEMO"}</span></div>{(admin ? [{time:"10:30 AM",name:"Ananya Rao",service:"Balayage & Colour",stylist:"Riya Desai",status:"Confirmed"},{time:"11:00 AM",name:"Aarav Sharma",service:"Signature Haircut",stylist:"Kabir Shah",status:"Checked in"},{time:"12:30 PM",name:"Meera Shah",service:"Glow Facial",stylist:"Mira Kapoor",status:"Confirmed"}] : [{time:"11:00 AM · 20 Dec",name:"Signature Haircut",service:"With Aarav Mehta",stylist:"45 minutes",status:"Confirmed"}]).map((b,i)=><div className="dash-appointment" key={i}><div className="dash-time">{b.time}</div><div className="dash-booking-info"><b>{b.name}</b><small>{b.service} · {b.stylist}</small></div><span className="booking-status">{b.status}</span></div>)}</article><article className="dash-panel dash-side-panel"><span className="eyebrow">QUICK ACTION</span><h3>{admin ? "Manage your studio" : "Make it your moment"}</h3><p>{admin ? "This demo dashboard is ready for connecting real appointment and customer data later." : "Explore the service menu and request your next appointment."}</p><button className="btn btn-primary" onClick={onWebsite}>{admin ? "Open salon website" : "Book an appointment"}<ArrowUpRight size={16}/></button><div className="dash-note">All figures and bookings shown here are sample demo data.</div></article></section>
      <div className="dash-footer">© 2025 LUXORA STUDIO · FRONTEND DEMO PORTAL</div>
    </main>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState("Signature Haircut");
  const [beforeAfter, setBeforeAfter] = useState(52);
  const [activeGallery, setActiveGallery] = useState("All");
  const [authOpen, setAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const filteredServices = useMemo(() => activeCategory === "All" ? services : services.filter(s => s.category === activeCategory), [activeCategory]);
  const openBooking = (service = "Signature Haircut") => { setSelectedService(service); setSubmitted(false); setBookingOpen(true); };

  if (currentUser) return <DemoDashboard user={currentUser} onLogout={() => setCurrentUser(null)} onWebsite={() => { setCurrentUser(null); setAuthOpen(false); window.location.hash = "home"; }} />;
  if (authOpen) return <AuthScreen onLogin={setCurrentUser} onBack={() => setAuthOpen(false)} />;

  return <div className="site-shell">
    <div className="announcement"><span>THE LUXORA EXPERIENCE</span><i /> A little time for yourself goes a long way <i /><span>INDULGE IN YOUR BEST</span></div>
    <header className="nav-wrap">
      <a className="brand" href="#home" aria-label="Luxora home"><span className="brand-mark">L</span><span className="brand-name">LUXORA<small>UNISEX SALON & STUDIO</small></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {["Home", "Services", "Experience", "Artists", "Lookbook", "Contact"].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
      <button className="nav-login" onClick={() => setAuthOpen(true)}><UserRound size={15}/> Login</button>
      <button className="nav-book" onClick={() => openBooking()}><CalendarDays size={15}/> Book a visit <ArrowUpRight size={15}/></button>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-video-wrap">
          <video className="hero-video" autoPlay muted loop playsInline poster={photos.hero}>
            <source src="https://videos.pexels.com/video-files/3998406/3998406-hd_1920_1080_25fps.mp4" type="video/mp4"/>
          </video>
          <img className="hero-fallback" src={photos.hero} alt="Elegant salon interior" />
        </div>
        <div className="hero-shade"/>
        <div className="hero-grain"/>
        <div className="hero-content">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="hero-kicker"><span/> UNISEX SALON & STUDIO <span/></motion.div>
          <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: 1 }}>LOOK GOOD.<br/>FEEL <em>UNSTOPPABLE.</em></motion.h1>
          <motion.p className="hero-tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>Your Style. Your Identity. Your Luxury.</motion.p>
          <motion.p className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6 }}>A considered approach to hair, beauty and grooming.<br className="desktop-break"/> Made personal, finished beautifully.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .75 }}>
            <button className="btn btn-primary" onClick={() => openBooking()}>Book your appointment <ArrowUpRight size={17}/></button>
            <a className="btn btn-ghost" href="#services">Explore services <ArrowRight size={17}/></a>
          </motion.div>
          <div className="hero-note"><span className="note-line"/> BEAUTY, WITH INTENTION <span className="note-dot"/> EST. 2020</div>
        </div>
        <div className="hero-side-note">A NEW POINT OF VIEW <b>01 / 04</b></div>
        <a className="scroll-cue" href="#services"><span/> SCROLL TO DISCOVER</a>
        <div className="hero-bottom">
          <div><Scissors/><span>Expert artists</span></div><div><Gem/><span>Thoughtful details</span></div><div><Flower2/><span>Unisex rituals</span></div><div><Sparkles/><span>Personal luxury</span></div>
        </div>
      </section>

      <section className="intro section-pad" id="experience">
        <div className="intro-image"><img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=90" alt="Warm modern salon interior"/><span className="image-caption">THE LUXORA STUDIO · MUMBAI</span></div>
        <motion.div className="intro-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="eyebrow">MORE THAN A SALON</span>
          <h2>Beauty is personal.<br/><em>Your experience should be too.</em></h2>
          <p>At LUXORA, every detail is considered — from the first consultation to the final look. Our artists bring craft, care and a fresh point of view to every appointment.</p>
          <a className="text-link" href="#artists">Meet the people behind the craft <ArrowUpRight size={16}/></a>
          <div className="intro-stats"><div><strong>25<span>+</span></strong><small>Signature services</small></div><div><strong>4.9<span>★</span></strong><small>Guest experience rating</small></div><div><strong>1:1</strong><small>Personal consultations</small></div></div>
        </motion.div>
      </section>

      <section className="services section-pad" id="services">
        <SectionHeading eyebrow="THE LUXORA MENU" title="A ritual for" italic="every you." text="Thoughtfully curated services, tailored to your style and the way you want to feel."/>
        <div className="filter-row">{["All", "Hair", "Grooming", "Spa", "Skin"].map(c => <button key={c} className={activeCategory === c ? "filter active" : "filter"} onClick={() => setActiveCategory(c)}>{c}</button>)}</div>
        <motion.div layout className="service-grid">
          <AnimatePresence mode="popLayout">{filteredServices.map((s, i) => <motion.article layout key={s.id} className="service-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .35 }}>
            <div className="service-photo"><img src={s.image} alt={s.name}/><span className="service-number">0{i+1}</span><button className="round-arrow" onClick={() => openBooking(s.name)} aria-label={`Book ${s.name}`}><ArrowUpRight/></button></div>
            <div className="service-info"><div><span className="service-category">{s.category}</span><h3>{s.name}</h3><p>{s.detail}</p></div><div className="service-meta"><span><Clock3 size={13}/> {s.time}</span><strong>{s.price}</strong></div></div>
          </motion.article>)}</AnimatePresence>
        </motion.div>
        <div className="center-link"><a href="#contact" className="text-link">View the full service menu <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="transformation section-pad">
        <div className="transformation-copy">
          <span className="eyebrow">THE ART OF CHANGE</span>
          <h2>A little change.<br/><em>A whole new feeling.</em></h2>
          <p>Every transformation begins with a conversation. Explore the craft, the detail and the confidence that comes with a look made just for you.</p>
          <button className="btn btn-primary" onClick={() => openBooking("Personal style consultation")}>Start your transformation <ArrowUpRight size={17}/></button>
          <div className="drag-hint"><span>←</span> DRAG TO REVEAL <span>→</span></div>
        </div>
        <div className="comparison">
          <div className="comparison-after"><img src="https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1000&q=90" alt="Styled hair transformation"/></div>
          <div className="comparison-before" style={{ width: `${beforeAfter}%` }}><img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=90" alt="Before styling look"/></div>
          <div className="comparison-line" style={{ left: `${beforeAfter}%` }}><span>↔</span></div>
          <div className="compare-label before">BEFORE</div><div className="compare-label after">AFTER</div>
          <input aria-label="Drag to compare before and after" type="range" min="5" max="95" value={beforeAfter} onChange={e => setBeforeAfter(Number(e.target.value))}/>
        </div>
      </section>

      <section className="artists section-pad" id="artists">
        <SectionHeading eyebrow="THE HANDS BEHIND THE ART" title="Meet your" italic="artists." text="Good style is a collaboration. Get to know the people who make it happen."/>
        <div className="artist-grid">{stylists.map((person, i) => <motion.article className="artist-card" key={person.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .08 }}>
          <div className="artist-photo"><img src={person.image} alt={person.name}/><span className="artist-rating"><Star size={12} fill="currentColor"/> {person.rating}</span></div>
          <div className="artist-info"><div><h3>{person.name}</h3><p>{person.role}</p></div><span>{person.years}</span></div>
        </motion.article>)}</div>
      </section>

      <section className="offer-band">
        <div className="offer-image"><img src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1200&q=85" alt="Salon styling experience"/></div>
        <div className="offer-copy"><span className="eyebrow">A LITTLE SOMETHING EXTRA</span><h2>Your first visit.<br/><em>Our little welcome.</em></h2><p>Enjoy 15% off your first LUXORA experience. A warm welcome, a thoughtful consultation and a look that feels like you.</p><button className="btn btn-light" onClick={() => openBooking()}>Claim your welcome offer <ArrowUpRight size={17}/></button><small>*Demo offer for this frontend concept.</small></div>
      </section>

      <section className="lookbook section-pad" id="lookbook">
        <SectionHeading eyebrow="THE LUXORA EDIT" title="Looks worth" italic="keeping." text="A glimpse into the details, the atmosphere and the artistry of our studio."/>
        <div className="gallery-grid book-lookbook">
          {[
            { image: photos.gallery1, title: "The studio", note: "A space to unwind" },
            { image: photos.gallery2, title: "The ritual", note: "Care in every detail" },
            { image: photos.gallery3, title: "The artists", note: "Crafted around you" },
            { image: photos.gallery4, title: "The finishing touch", note: "The details matter" }
          ].map((item, i) => (
            <motion.article
              className={`gallery-item gallery-page gallery-${i + 1}`}
              key={item.title}
              initial={{ opacity: 0, y: 54, rotateY: i % 2 === 0 ? -20 : 20, rotateX: 5, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: 0.9, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.015, transition: { duration: 0.3 } }}
            >
              <div className="gallery-page-inner">
                <img
                  src={item.image}
                  alt={`${item.title} at LUXORA`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = photos.galleryFallback;
                  }}
                />
                <div className="gallery-page-shade" />
                <span className="gallery-edition">THE LUXORA EDIT · 0{i + 1}</span>
                <div className="gallery-page-copy">
                  <small>CHAPTER 0{i + 1}</small>
                  <h3>{item.title}</h3>
                  <p>{item.note}</p>
                </div>
                <span className="gallery-page-number">0{i + 1}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="testimonial section-pad">
        <div className="quote-mark">“</div><span className="eyebrow">KIND WORDS</span>
        <h2>“The best part was feeling <em>understood.</em><br/>The result felt completely me.”</h2>
        <div className="quote-author"><div className="avatar">A</div><div><strong>Ananya R.</strong><small>LUXORA guest · Mumbai</small></div><div className="stars">★★★★★</div></div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-main"><span className="eyebrow">COME AS YOU ARE</span><h2>Your next great<br/><em>hair day starts here.</em></h2><p>Take a moment for yourself. We'll take care of the details.</p><button className="btn btn-primary" onClick={() => openBooking()}>Book your visit <ArrowUpRight size={17}/></button></div>
        <div className="contact-details"><div><MapPin/><span><b>Find the studio</b><small>Link Road, Kandivali West<br/>Mumbai, Maharashtra</small></span></div><div><Phone/><span><b>Let's talk</b><small>+91 98765 43210<br/>hello@luxora.studio</small></span></div><div><Clock3/><span><b>Studio hours</b><small>Monday – Sunday<br/>10:00 AM – 9:00 PM</small></span></div><a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link"><Instagram size={17}/> Follow the LUXORA edit <ArrowUpRight size={15}/></a></div>
      </section>
    </main>

    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">L</span><span className="brand-name">LUXORA<small>UNISEX SALON & STUDIO</small></span></a><span>© 2025 LUXORA STUDIO. MADE WITH CARE.</span><a href="#home">BACK TO TOP ↑</a></footer>

    <AnimatePresence>{bookingOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setBookingOpen(false)}>
      <motion.div className="booking-modal" initial={{ opacity: 0, y: 25, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setBookingOpen(false)}><X/></button>
        {!submitted ? <><span className="eyebrow">YOUR LUXORA MOMENT</span><h2>Let's make time<br/><em>for you.</em></h2><p className="modal-intro">Share a few details and our team will confirm your appointment.</p>
          <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
            <label>Your name<input required placeholder="Full name" /></label>
            <label>Mobile number<input required type="tel" pattern="[0-9+ -]{8,15}" placeholder="+91" /></label>
            <label>Choose a service<select value={selectedService} onChange={e => setSelectedService(e.target.value)}>{services.map(s => <option key={s.id}>{s.name}</option>)}<option>Personal style consultation</option></select></label>
            <div className="form-row"><label>Preferred date<input required type="date" min={new Date().toISOString().split("T")[0]}/></label><label>Preferred time<select><option>11:00 AM</option><option>12:30 PM</option><option>2:00 PM</option><option>4:00 PM</option><option>6:00 PM</option></select></label></div>
            <button className="btn btn-primary submit-btn" type="submit">Request appointment <ArrowUpRight size={17}/></button>
            <small className="demo-note">Frontend demo only — this request is not sent or stored.</small>
          </form>
        </> : <div className="success-state"><div className="success-icon"><Check/></div><span className="eyebrow">REQUEST READY</span><h2>Thank you.<br/><em>We look forward to it.</em></h2><p>Your demo appointment request has been completed on this screen. No data has been sent to a server.</p><button className="btn btn-primary" onClick={() => setBookingOpen(false)}>Lovely, close</button></div>}
      </motion.div>
    </motion.div>}</AnimatePresence>
  </div>;
}

export default App;
