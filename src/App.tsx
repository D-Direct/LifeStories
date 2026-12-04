import { FormEvent, ReactNode, useState } from "react";

type Screen = "landing" | "login" | "signup" | "onboarding" | "app";
type AppView = "home" | "timeline" | "studio" | "companions" | "family";

const photos = {
  hero: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80",
  car: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80",
  coast: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  family: "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=900&q=80",
  dog: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80",
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <path d="m9 18 6-6-6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5a5.5 5.5 0 0 0 1.1-8.9Z" />,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
    timeline: <><circle cx="6" cy="5" r="2" /><circle cx="18" cy="12" r="2" /><circle cx="6" cy="19" r="2" /><path d="M8 5h5a5 5 0 0 1 5 5M16 14a5 5 0 0 1-5 5H8" /></>,
    sparkles: <><path d="m12 3 1.3 3.7L17 8l-3.7 1.3L12 13l-1.3-3.7L7 8l3.7-1.3L12 3Z" /><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 14l.8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14Z" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
    play: <path d="m6 3 14 9-14 9V3Z" />,
    camera: <><path d="M14.5 4 16 7h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4l1.5-3h5Z" /><circle cx="12" cy="13" r="4" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    x: <path d="m6 6 12 12M18 6 6 18" />,
    logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="logo" aria-label="LifeStories home">
      <span className="logo-mark"><span /></span>
      <span>Life<span>Stories</span></span>
    </button>
  );
}

const Button = ({ children, variant = "primary", className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }) => (
  <button className={`btn btn-${variant} ${className}`} {...props}>{children}</button>
);

function Landing({ navigate }: { navigate: (screen: Screen) => void }) {
  const [menu, setMenu] = useState(false);
  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };
  return (
    <div className="landing">
      <header className="site-header">
        <Logo />
        <nav className={menu ? "open" : ""}>
          <button onClick={() => go("features")}>Features</button>
          <button onClick={() => go("stories")}>Stories</button>
          <button onClick={() => go("families")}>Families</button>
          <button onClick={() => go("security")}>Security</button>
          <button onClick={() => go("about")}>About</button>
          <button className="mobile-signin" onClick={() => navigate("login")}>Sign in</button>
        </nav>
        <div className="header-actions">
          <Button variant="ghost" onClick={() => navigate("login")}>Sign in</Button>
          <Button onClick={() => navigate("signup")}>Get started</Button>
          <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><Icon name={menu ? "x" : "menu"} /></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Icon name="sparkles" size={16} /> Your life, beautifully remembered</div>
            <h1>Every piece has a story. <span>Together, they become your life.</span></h1>
            <p>Capture meaningful moments, plan what comes next, and create stories your family will treasure for generations.</p>
            <div className="hero-actions">
              <Button onClick={() => navigate("signup")}>Start your story <Icon name="arrow" size={18} /></Button>
              <Button variant="secondary" onClick={() => go("stories")}><Icon name="play" size={16} /> See how it works</Button>
            </div>
            <div className="trust-row">
              <span><Icon name="lock" size={15} /> Private by default</span>
              <span><Icon name="shield" size={15} /> You own your story</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><img src={photos.hero} alt="Family enjoying a meaningful moment together" /></div>
            <div className="memory-card memory-one">
              <img src={photos.car} alt="" />
              <div><small>JUNE 2024</small><strong>Our first road trip</strong><span>Big Sur, California</span></div>
            </div>
            <div className="memory-card memory-two">
              <span className="round-icon"><Icon name="heart" size={18} /></span>
              <div><small>LIFE PIECES</small><strong>128 memories</strong></div>
            </div>
            <div className="scribble">your moments, your way</div>
          </div>
        </section>

        <section className="brand-strip">
          <span>Made for every chapter of life</span>
          <div><b>Families</b><b>Milestones</b><b>Adventures</b><b>Everyday magic</b></div>
        </section>

        <section className="section" id="features">
          <div className="section-heading">
            <span className="kicker">Everything in one place</span>
            <h2>Your life is made of pieces.<br />We help you bring them together.</h2>
            <p>From a small everyday moment to a once-in-a-lifetime milestone, LifeStories helps you remember, prepare, create, and preserve.</p>
          </div>
          <div className="feature-grid">
            {[
              ["camera", "Capture", "Save photos, videos, voice notes, and the little details that make every memory yours.", "blue"],
              ["calendar", "Plan", "Turn future goals into thoughtful journeys with practical reminders and trusted guidance.", "teal"],
              ["sparkles", "Create", "Shape your moments into beautiful, editable stories with a little help from AI.", "purple"],
              ["users", "Share", "Invite the people you trust to contribute their perspective, privately and safely.", "peach"],
              ["shield", "Preserve", "Keep your originals, export anytime, and build a legacy that lasts for generations.", "green"],
            ].map(([icon, title, text, color]) => (
              <article className={`feature-card ${color}`} key={title}>
                <span className="feature-icon"><Icon name={icon} /></span>
                <h3>{title}</h3><p>{text}</p><button onClick={() => navigate("signup")}>Learn more <Icon name="arrow" size={15} /></button>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section" id="stories">
          <div className="story-image">
            <img src={photos.coast} alt="A scenic coastal road trip" />
            <div className="photo-note"><span>Summer 2024</span><strong>The coast, the old car,<br />and nowhere we had to be.</strong></div>
          </div>
          <div className="story-copy">
            <span className="kicker">More than a photo album</span>
            <h2>Remember the story behind the moment.</h2>
            <p>Photos show what happened. Your LifeStory remembers how it felt, who was there, and why it mattered.</p>
            <ul>
              <li><span><Icon name="check" size={16} /></span><div><strong>Add the details that matter</strong><p>People, places, dates, voice notes, and your own words.</p></div></li>
              <li><span><Icon name="check" size={16} /></span><div><strong>Let AI help, never take over</strong><p>Every suggestion is grounded in your memories and yours to edit.</p></div></li>
              <li><span><Icon name="check" size={16} /></span><div><strong>Create something worth keeping</strong><p>Turn Life Pieces into written stories, family albums, and more.</p></div></li>
            </ul>
            <Button onClick={() => navigate("signup")}>Create your first Life Piece</Button>
          </div>
        </section>

        <section className="family-section" id="families">
          <div>
            <span className="kicker">Built for belonging</span>
            <h2>Every family remembers it differently. That&apos;s the beautiful part.</h2>
            <p>Invite family to add their own memories and perspectives. Every voice stays attributed, every contribution stays in your control.</p>
            <Button variant="secondary" onClick={() => navigate("signup")}>Explore family stories <Icon name="arrow" size={16} /></Button>
          </div>
          <div className="family-collage">
            <img src={photos.family} alt="Family together outdoors" />
            <div className="comment-bubble"><div className="avatar">M</div><p><strong>Mum added a memory</strong><br />“I remember that day so clearly...”</p></div>
          </div>
        </section>

        <section className="security-section" id="security">
          <span className="shield-large"><Icon name="shield" size={34} /></span>
          <div><span className="kicker">Private from the very first piece</span><h2>Your life is yours. Always.</h2></div>
          <div className="security-points">
            <p><Icon name="lock" size={18} /><span><strong>Only Me by default</strong><br />Nothing is shared unless you choose.</span></p>
            <p><Icon name="shield" size={18} /><span><strong>You're in control</strong><br />Edit, export, or delete at any time.</span></p>
          </div>
        </section>

        <section className="cta-section" id="about">
          <span className="kicker">Your story is already happening</span>
          <h2>Start keeping the pieces that matter.</h2>
          <p>Free to begin. Private by default. Yours forever.</p>
          <Button onClick={() => navigate("signup")}>Start your story <Icon name="arrow" size={17} /></Button>
        </section>
      </main>

      <footer>
        <Logo />
        <p>Every piece has a story.</p>
        <div><button onClick={() => go("features")}>Features</button><button onClick={() => go("security")}>Privacy</button><button onClick={() => navigate("login")}>Sign in</button></div>
        <span>© 2025 LifeStories. Prototype experience.</span>
      </footer>
    </div>
  );
}

function Auth({ mode, navigate }: { mode: "login" | "signup"; navigate: (s: Screen) => void }) {
  const signup = mode === "signup";
  const submit = (e: FormEvent) => { e.preventDefault(); navigate(signup ? "onboarding" : "app"); };
  return (
    <div className="auth-page">
      <div className="auth-top"><Logo onClick={() => navigate("landing")} /><button onClick={() => navigate("landing")}><Icon name="x" /></button></div>
      <div className="auth-shell">
        <div className="auth-intro">
          <span className="kicker">{signup ? "Your story starts here" : "Welcome back"}</span>
          <h1>{signup ? "Begin your LifeStory." : "Continue your story."}</h1>
          <p>{signup ? "Create a private place for the memories, people, and moments that make your life yours." : "Your memories, stories, and family moments are waiting for you."}</p>
          <div className="auth-quote"><Icon name="shield" /><p><strong>Private by default</strong><br />Every new Life Piece starts as Only Me. You decide what to share and with whom.</p></div>
        </div>
        <div className="auth-card">
          <h2>{signup ? "Create your account" : "Sign in to LifeStories"}</h2>
          <p>{signup ? "It only takes a minute." : "Use your demo account to continue."}</p>
          <div className="social-buttons">
            <button onClick={() => navigate(signup ? "onboarding" : "app")}><b>G</b> Continue with Google</button>
            <button onClick={() => navigate(signup ? "onboarding" : "app")}><b>●</b> Continue with Apple</button>
          </div>
          <div className="divider"><span>or continue with email</span></div>
          <form onSubmit={submit} noValidate>
            {signup && <label>Full name<input placeholder="Your name" /></label>}
            <label>Email address<input type="email" placeholder="you@example.com" defaultValue={!signup ? "alex@example.com" : ""} /></label>
            <label>Password<div className="input-wrap"><input type="password" placeholder="At least 8 characters" defaultValue={!signup ? "demo1234" : ""} /></div></label>
            {!signup && <button type="button" className="forgot">Forgot password?</button>}
            <Button type="submit">{signup ? "Create account" : "Sign in"} <Icon name="arrow" size={16} /></Button>
          </form>
          <Button variant="ghost" className="demo-access" onClick={() => navigate("app")}>Explore the full demo without signing in <Icon name="arrow" size={15} /></Button>
          <p className="switch-auth">{signup ? "Already have an account?" : "New to LifeStories?"} <button onClick={() => navigate(signup ? "login" : "signup")}>{signup ? "Sign in" : "Create an account"}</button></p>
          <small>Demo only — no account data is sent or stored.</small>
        </div>
      </div>
    </div>
  );
}

function Onboarding({ finish }: { finish: () => void }) {
  const [step, setStep] = useState(1);
  const [interests, setInterests] = useState<string[]>(["Family", "Travel"]);
  const [ai, setAi] = useState(true);
  const interestList = ["Family", "Pets", "Vehicles", "Home", "Education", "Career", "Travel", "Wellness", "Creativity", "Community", "Not sure yet"];
  const toggle = (item: string) => setInterests((x) => x.includes(item) ? x.filter((i) => i !== item) : [...x, item]);
  return (
    <div className="onboarding">
      <header><Logo /><span>Step {step} of 3</span></header>
      <div className="progress"><i style={{ width: `${(step / 3) * 100}%` }} /></div>
      <main>
        {step === 1 && <div className="setup-card">
          <span className="setup-icon blue"><Icon name="users" /></span>
          <span className="kicker">Make it yours</span><h1>Tell us a little about you.</h1><p>This helps us personalize prompts and show the right guidance. You can change it anytime.</p>
          <div className="profile-photo"><div>A</div><button><Icon name="camera" size={16} /> Add a photo</button><small>Optional</small></div>
          <div className="form-grid">
            <label>Display name<input defaultValue="Alex" /></label><label>Country or region<select defaultValue="Australia"><option>Australia</option><option>United States</option><option>United Kingdom</option><option>Canada</option></select></label>
            <label>Language<select><option>English</option></select></label><label>Timezone<select><option>GMT +10:00</option><option>GMT -05:00</option></select></label>
          </div>
        </div>}
        {step === 2 && <div className="setup-card">
          <span className="setup-icon purple"><Icon name="heart" /></span>
          <span className="kicker">Shape your experience</span><h1>What matters to you?</h1><p>Pick as many as you like. We&apos;ll use these to suggest prompts and story ideas—not for advertising.</p>
          <div className="interest-grid">{interestList.map((item) => <button key={item} onClick={() => toggle(item)} className={interests.includes(item) ? "selected" : ""}>{item}{interests.includes(item) && <Icon name="check" size={15} />}</button>)}</div>
        </div>}
        {step === 3 && <div className="setup-card finish-card">
          <span className="setup-icon green"><Icon name="shield" /></span>
          <span className="kicker">You're in control</span><h1>Start private. Share when ready.</h1><p>We&apos;ve chosen privacy-friendly defaults. Review them now and adjust anytime in Settings.</p>
          <div className="setting-row"><span className="round-icon"><Icon name="lock" /></span><div><strong>Default visibility</strong><p>New Life Pieces are visible only to you.</p></div><b>Only me</b></div>
          <div className="setting-row"><span className="round-icon"><Icon name="sparkles" /></span><div><strong>AI story assistance</strong><p>Get editable suggestions grounded in your memories.</p></div><button className={`toggle ${ai ? "on" : ""}`} onClick={() => setAi(!ai)}><i /></button></div>
          <div className="setting-row"><span className="round-icon"><Icon name="bell" /></span><div><strong>Gentle memory prompts</strong><p>Receive occasional prompts to help you remember.</p></div><button className="toggle on"><i /></button></div>
          <div className="privacy-note"><Icon name="shield" size={18} /><p><strong>Your data remains yours.</strong> Export or delete it whenever you choose. We never sell your personal information.</p></div>
        </div>}
        <div className="setup-actions">{step > 1 ? <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button> : <span />}<Button onClick={() => step < 3 ? setStep(step + 1) : finish()}>{step === 3 ? "Enter LifeStories" : "Continue"} <Icon name="arrow" size={16} /></Button></div>
      </main>
    </div>
  );
}

const memories = [
  { title: "The day we brought her home", date: "14 September 2024", meta: "Family · Home", image: photos.dog },
  { title: "Our first road trip", date: "22 June 2024", meta: "Travel · Adventure", image: photos.coast },
  { title: "A new chapter on four wheels", date: "03 April 2024", meta: "Milestone · Vehicle", image: photos.car },
];

function AddPiece({ close }: { close: () => void }) {
  const [saved, setSaved] = useState(false);
  return <div className="modal-backdrop"><div className="piece-modal">
    <div className="modal-head"><div><span className="kicker">New life piece</span><h2>{saved ? "Your memory is safe." : "Capture this moment"}</h2></div><button onClick={close}><Icon name="x" /></button></div>
    {saved ? <div className="saved-state"><span><Icon name="check" size={30} /></span><h3>Added to your timeline</h3><p>This demo keeps the memory for the current session only.</p><Button onClick={close}>View timeline</Button></div> :
    <form onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
      <button type="button" className="upload-area"><Icon name="camera" size={28} /><strong>Add photos or videos</strong><small>Choose files from your device (demo)</small></button>
      <label>What happened?<input required placeholder="Give this moment a title" /></label>
      <div className="form-grid"><label>When<input type="date" /></label><label>Where<input placeholder="Add a place" /></label></div>
      <label>Tell the story<textarea rows={4} placeholder="What made this moment meaningful?" /></label>
      <div className="privacy-select"><Icon name="lock" size={16} /><span><strong>Only me</strong><small>Your private default</small></span></div>
      <Button type="submit">Save Life Piece <Icon name="arrow" size={16} /></Button>
    </form>}
  </div></div>;
}

function Dashboard({ exit }: { exit: () => void }) {
  const [view, setView] = useState<AppView>("home");
  const [addPiece, setAddPiece] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const navItems: [AppView, string, string][] = [["home", "home", "Home"], ["timeline", "timeline", "My Life"], ["studio", "sparkles", "Story Studio"], ["companions", "bell", "Companions"], ["family", "users", "Family"]];
  const select = (v: AppView) => { setView(v); setMobileNav(false); };
  return <div className="app-shell">
    <aside className={mobileNav ? "open" : ""}>
      <div className="aside-top"><Logo /><button className="aside-close" onClick={() => setMobileNav(false)}><Icon name="x" /></button></div>
      <nav>{navItems.map(([id, icon, label]) => <button key={id} className={view === id ? "active" : ""} onClick={() => select(id)}><Icon name={icon} />{label}</button>)}</nav>
      <div className="aside-bottom"><div className="mini-profile"><div>A</div><span><strong>Alex Morgan</strong><small>Free plan</small></span><Icon name="more" /></div><button onClick={exit}><Icon name="logout" /> Back to website</button></div>
    </aside>
    <div className="app-main">
      <header className="app-header">
        <button className="app-menu" onClick={() => setMobileNav(true)}><Icon name="menu" /></button>
        <div><span className="mobile-logo">LifeStories</span><h2>{navItems.find((x) => x[0] === view)?.[2]}</h2></div>
        <div className="app-actions"><button className="icon-button"><Icon name="bell" /></button><Button onClick={() => setAddPiece(true)}><Icon name="plus" size={17} /> Add Life Piece</Button></div>
      </header>
      <main>
        {view === "home" && <HomeView setView={setView} add={() => setAddPiece(true)} />}
        {view === "timeline" && <TimelineView add={() => setAddPiece(true)} />}
        {view === "studio" && <StudioView />}
        {view === "companions" && <CompanionsView />}
        {view === "family" && <FamilyView />}
      </main>
    </div>
    {addPiece && <AddPiece close={() => setAddPiece(false)} />}
  </div>;
}

function HomeView({ setView, add }: { setView: (v: AppView) => void; add: () => void }) {
  return <div className="dashboard-content">
    <section className="welcome"><div><span>MONDAY, 18 NOVEMBER</span><h1>Good morning, Alex.</h1><p>Every story starts with a moment worth remembering.</p></div><div className="daily-prompt"><Icon name="sparkles" /><span><small>TODAY&apos;S MEMORY PROMPT</small><strong>What&apos;s a family tradition you hope never changes?</strong><button onClick={add}>Capture this memory <Icon name="arrow" size={14} /></button></span></div></section>
    <div className="stats-row"><div><span className="round-icon blue"><Icon name="camera" /></span><p><strong>12</strong><small>Life Pieces</small></p></div><div><span className="round-icon purple"><Icon name="sparkles" /></span><p><strong>3</strong><small>Stories created</small></p></div><div><span className="round-icon green"><Icon name="users" /></span><p><strong>4</strong><small>Family members</small></p></div><div><span className="round-icon peach"><Icon name="calendar" /></span><p><strong>6 months</strong><small>Your story so far</small></p></div></div>
    <div className="content-grid">
      <section className="recent-section"><div className="title-row"><div><span className="kicker">Your recent moments</span><h2>Life Pieces</h2></div><button onClick={() => setView("timeline")}>View timeline <Icon name="arrow" size={15} /></button></div>
        <div className="memory-grid">{memories.map((m) => <article key={m.title}><img src={m.image} alt="" /><div><small>{m.date}</small><h3>{m.title}</h3><p>{m.meta}</p></div></article>)}</div>
      </section>
      <aside className="side-cards">
        <div className="companion-card"><span className="kicker">Active companion</span><div className="card-icon"><Icon name="calendar" /></div><h3>Vehicle registration</h3><p>Due in 84 days</p><div className="mini-progress"><i /></div><small>2 of 5 steps ready</small><button onClick={() => setView("companions")}>Continue preparing <Icon name="arrow" size={15} /></button></div>
        <div className="year-card"><Icon name="sparkles" /><span><small>STORY STUDIO</small><h3>Your 2024, in moments</h3><p>Turn this year&apos;s memories into a beautiful story.</p><button onClick={() => setView("studio")}>Create My Year</button></span></div>
      </aside>
    </div>
  </div>;
}

function TimelineView({ add }: { add: () => void }) {
  return <div className="view-content"><div className="view-hero"><div><span className="kicker">Your life, piece by piece</span><h1>My Life</h1><p>All the moments, milestones, people, and places that make your story yours.</p></div><Button onClick={add}><Icon name="plus" size={17} /> Add a moment</Button></div>
    <div className="filter-row"><button className="active">All pieces</button><button>Family</button><button>Travel</button><button>Milestones</button><button>Everyday</button></div>
    <div className="timeline-list"><div className="year-label">2024</div>{memories.map((m, i) => <article key={m.title}><div className="timeline-dot" /><img src={m.image} alt="" /><div><small>{m.date}</small><h3>{m.title}</h3><p>{i === 0 ? "The first afternoon at home, tiny paws on every surface and a feeling that our family had just grown." : i === 1 ? "No plans, no rush—just the coast ahead and our favourite songs playing." : "The keys, that new-car smell, and a milestone we'd been working toward for years."}</p><span>{m.meta}</span></div><button><Icon name="more" /></button></article>)}</div>
  </div>;
}

function StudioView() {
  const [theme, setTheme] = useState("Warm & nostalgic");
  return <div className="view-content"><div className="view-hero"><div><span className="kicker purple-text">Create with your memories</span><h1>Story Studio</h1><p>Bring selected Life Pieces together into something beautiful, editable, and yours.</p></div></div>
    <div className="studio-banner"><div><Icon name="sparkles" size={28} /><span><small>FEATURED PROJECT</small><h2>Tell the story of your 2024</h2><p>We found 12 moments from this year, ready to shape into a story.</p><Button>Start creating <Icon name="arrow" size={16} /></Button></span></div><div className="stacked-images"><img src={photos.car} alt="" /><img src={photos.family} alt="" /><img src={photos.coast} alt="" /></div></div>
    <h2 className="subheading">Choose a story to create</h2><div className="template-grid"><article><span><Icon name="calendar" /></span><h3>My Year</h3><p>A look back at the moments that shaped your year.</p><button>Choose template <Icon name="arrow" size={14} /></button></article><article><span><Icon name="heart" /></span><h3>A person I love</h3><p>Celebrate someone through the memories you share.</p><button>Choose template <Icon name="arrow" size={14} /></button></article><article><span><Icon name="timeline" /></span><h3>A life chapter</h3><p>Bring a milestone or meaningful journey to life.</p><button>Choose template <Icon name="arrow" size={14} /></button></article></div>
    <div className="theme-picker"><strong>Preview style:</strong>{["Warm & nostalgic", "Clean & modern", "Playful"].map((x) => <button key={x} className={theme === x ? "active" : ""} onClick={() => setTheme(x)}>{x}</button>)}</div>
  </div>;
}

function CompanionsView() {
  const [done, setDone] = useState([true, true, false, false]);
  const tasks = ["Confirm registration expiry date", "Review estimated renewal cost", "Gather required documents", "Schedule renewal reminder"];
  return <div className="view-content"><div className="view-hero"><div><span className="kicker teal-text">Plan with confidence</span><h1>Companions</h1><p>Practical, trusted help for important life moments—always connected to your story.</p></div></div>
    <div className="companion-detail"><div className="companion-overview"><span className="setup-icon green"><Icon name="calendar" /></span><div><span className="status-pill">ACTIVE</span><h2>Vehicle registration renewal</h2><p>Your registration is due on 10 February 2025. We&apos;ll help you prepare without the last-minute rush.</p></div><div className="due-box"><small>DAYS TO GO</small><strong>84</strong><span>10 Feb 2025</span></div></div>
      <div className="checklist"><div className="title-row"><div><span className="kicker">Preparation plan</span><h2>Your checklist</h2></div><span>{done.filter(Boolean).length} of 4 complete</span></div>{tasks.map((task, i) => <button key={task} onClick={() => setDone(done.map((x, j) => j === i ? !x : x))}><span className={done[i] ? "checked" : ""}>{done[i] && <Icon name="check" size={14} />}</span><div><strong>{task}</strong><small>{i < 2 ? "Completed" : i === 2 ? "Recommended this month" : "Optional"}</small></div><Icon name="arrow" size={16} /></button>)}</div>
      <div className="source-note"><Icon name="shield" /><p><strong>Trusted, country-aware guidance</strong><br />Official requirements vary by location. Always confirm final details with your local authority.</p></div>
    </div>
  </div>;
}

function FamilyView() {
  const [invited, setInvited] = useState(false);
  return <div className="view-content"><div className="view-hero"><div><span className="kicker peach-text">Stories are better together</span><h1>Family</h1><p>Invite trusted people to remember with you. Every perspective stays clearly attributed.</p></div><Button onClick={() => setInvited(true)}><Icon name="plus" size={17} /> Invite family</Button></div>
    {invited && <div className="success-banner"><Icon name="check" /> Invitation link copied. This is a prototype—nothing was sent.</div>}
    <div className="family-panel"><div className="family-visual"><img src={photos.family} alt="Family sharing a moment" /><div><strong>4</strong><span>people in your family circle</span></div></div><div className="member-list"><h2>Your family circle</h2>{[["JM", "Jamie Morgan", "Contributor"], ["LM", "Louise Morgan", "Contributor"], ["DM", "Daniel Morgan", "Viewer"]].map(([a, n, r]) => <div key={n}><span>{a}</span><p><strong>{n}</strong><small>{r}</small></p><button><Icon name="more" /></button></div>)}<button className="invite-row" onClick={() => setInvited(true)}><Icon name="plus" /> Invite someone you trust</button></div></div>
    <div className="perspective-card"><span><Icon name="users" /></span><div><span className="kicker">A memory has many sides</span><h2>Collect different perspectives</h2><p>Family members can add their own version of a moment without changing yours. LifeStories keeps every voice distinct.</p></div><Button variant="secondary">See how it works</Button></div>
  </div>;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  if (screen === "landing") return <Landing navigate={setScreen} />;
  if (screen === "login" || screen === "signup") return <Auth mode={screen} navigate={setScreen} />;
  if (screen === "onboarding") return <Onboarding finish={() => setScreen("app")} />;
  return <Dashboard exit={() => setScreen("landing")} />;
}
