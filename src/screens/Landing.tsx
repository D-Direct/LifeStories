import { useState } from "react";
import { photos } from "../data";
import { useStore } from "../store";
import { Button, Icon, Logo } from "../ui";

export default function Landing() {
  const { setScreen } = useStore();
  const [menu, setMenu] = useState(false);
  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };
  const start = () => setScreen("signup");

  return (
    <div className="landing">
      <header className="site-header">
        <Logo />
        <nav className={menu ? "open" : ""}>
          <button onClick={() => go("features")}>How it works</button>
          <button onClick={() => go("stories")}>Stories</button>
          <button onClick={() => go("families")}>Families</button>
          <button onClick={() => go("security")}>Privacy</button>
          <button className="mobile-signin" onClick={() => setScreen("login")}>Sign in</button>
        </nav>
        <div className="header-actions">
          <Button variant="ghost" onClick={() => setScreen("login")}>Sign in</Button>
          <Button onClick={start}>Get started</Button>
          <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><Icon name={menu ? "x" : "menu"} /></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Icon name="lock" size={16} /> The private family photo album</div>
            <h1>Every photo has a story. <span>Keep them together, as a family.</span></h1>
            <p>A private place for your family's photos, organised around the moments that matter, with the stories behind them told by everyone who was there.</p>
            <div className="hero-actions">
              <Button onClick={start}>Start your family album <Icon name="arrow" size={18} /></Button>
              <Button variant="secondary" onClick={() => go("features")}><Icon name="play" size={16} /> See how it works</Button>
            </div>
            <div className="trust-row">
              <span><Icon name="lock" size={15} /> Private by default</span>
              <span><Icon name="shield" size={15} /> Export anytime</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><img src={photos.hero} alt="A family celebrating together" /></div>
            <div className="memory-card memory-one">
              <img src={photos.family} alt="" />
              <div><small>12 MARCH 2026</small><strong>Ava's 2nd birthday</strong><span>3 family memories</span></div>
            </div>
            <div className="memory-card memory-two">
              <span className="round-icon"><Icon name="mic" size={18} /></span>
              <div><small>GRANDMA LOUISE</small><strong>added a voice memory</strong></div>
            </div>
            <div className="scribble">told by everyone who was there</div>
          </div>
        </section>

        <section className="brand-strip">
          <span>Made for every family moment</span>
          <div><b>Birthdays</b><b>Weddings</b><b>New babies</b><b>Trips</b><b>Everyday magic</b></div>
        </section>

        <section className="section" id="features">
          <div className="section-heading">
            <span className="kicker">How it works</span>
            <h2>Photos show what happened.<br />Stories remember why it mattered.</h2>
            <p>LifeStories keeps each event's photos together with the story behind it, and lets the whole family add what they remember.</p>
          </div>
          <div className="feature-grid">
            {[
              ["camera", "Capture", "Add photos, videos and notes in minutes, or turn a group of photos we found into a story.", "blue"],
              ["mic", "Tell it", "Write the story, or just press record and talk. Perfect for grandparents.", "purple"],
              ["users", "Family voices", "Ask relatives what they remember. Each memory stays under their name.", "peach"],
              ["repeat", "Every year", "Birthdays and anniversaries line up year after year, so you can watch your family grow.", "teal"],
              ["shield", "Private, and yours", "Only you see a story until you share it. Keep originals and export anytime.", "green"],
            ].map(([icon, title, text, color]) => (
              <article className={`feature-card ${color}`} key={title}>
                <span className="feature-icon"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <button onClick={start}>Try it <Icon name="arrow" size={15} /></button>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section" id="stories">
          <div className="story-image">
            <img src={photos.coast} alt="A coastal road trip" />
            <div className="photo-note"><span>June 2024</span><strong>The coast, the old car,<br />and nowhere we had to be.</strong></div>
          </div>
          <div className="story-copy">
            <span className="kicker">More than a photo album</span>
            <h2>Remember the story behind the moment.</h2>
            <p>Your phone remembers what it looked like. LifeStories remembers how it felt, who was there, and what they would tell you about it.</p>
            <ul>
              <li><span><Icon name="check" size={16} /></span><div><strong>Tell it your way</strong><p>Write it down, or just press record and talk.</p></div></li>
              <li><span><Icon name="check" size={16} /></span><div><strong>Ask the people who were there</strong><p>Send Grandma a link. She can answer by voice, with no account needed.</p></div></li>
              <li><span><Icon name="check" size={16} /></span><div><strong>Keep it for the next generation</strong><p>Original photos kept safe, and everything can be exported.</p></div></li>
            </ul>
            <Button onClick={start}>Create your first story</Button>
          </div>
        </section>

        <section className="family-section" id="families">
          <div>
            <span className="kicker">Built for families</span>
            <h2>Every family remembers it differently. That&apos;s the beautiful part.</h2>
            <p>Invite family to add their own memories. Every voice stays credited to the person who shared it, and you decide who sees each story.</p>
            <Button variant="secondary" onClick={start}>Start your family album <Icon name="arrow" size={16} /></Button>
          </div>
          <div className="family-collage">
            <img src={photos.family} alt="Family together outdoors" />
            <div className="comment-bubble"><div className="avatar">L</div><p><strong>Grandma Louise added a memory</strong><br />“She blew out the candles before we finished singing...”</p></div>
          </div>
        </section>

        <section className="security-section" id="security">
          <span className="shield-large"><Icon name="shield" size={34} /></span>
          <div><span className="kicker">Private from the very first photo</span><h2>Your family's memories are yours. Always.</h2></div>
          <div className="security-points">
            <p><Icon name="lock" size={18} /><span><strong>Only me by default</strong><br />Nothing is shared until you choose who sees it.</span></p>
            <p><Icon name="shield" size={18} /><span><strong>No ads, no public profiles</strong><br />Export or delete everything, anytime, on every plan.</span></p>
          </div>
        </section>

        <section className="cta-section" id="about">
          <span className="kicker">Your family's story is already happening</span>
          <h2>Start your family album today.</h2>
          <p>Free to begin. Private by default. Yours forever.</p>
          <Button onClick={start}>Get started <Icon name="arrow" size={17} /></Button>
        </section>
      </main>

      <footer>
        <Logo />
        <p>Every photo has a story.</p>
        <div><button onClick={() => go("features")}>How it works</button><button onClick={() => go("security")}>Privacy</button><button onClick={() => setScreen("login")}>Sign in</button></div>
        <span>© 2026 LifeStories. Prototype.</span>
      </footer>
    </div>
  );
}
