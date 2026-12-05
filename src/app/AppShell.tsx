import { useStore, View } from "../store";
import { Avatar, Button, Icon, Logo } from "../ui";
import Family from "./Family";
import Home from "./Home";
import NewStory from "./NewStory";
import People from "./People";
import Stories from "./Stories";
import StoryDetail from "./StoryDetail";

const NAV: [View["name"], string, string][] = [
  ["home", "home", "Home"],
  ["stories", "book", "Stories"],
  ["people", "user", "People"],
  ["family", "users", "Family"],
];

export default function AppShell() {
  const { view, go, me, familyName, setScreen, composer, openComposer } = useStore();
  const active = view.name === "story" ? "stories" : view.name;
  const title = NAV.find((n) => n[0] === active)?.[2];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo onClick={() => go({ name: "home" })} />
        <div className="family-pill"><Icon name="users" size={15} /> {familyName}</div>
        <nav>
          {NAV.map(([id, icon, label]) => (
            <button key={id} className={active === id ? "active" : ""} onClick={() => go({ name: id } as View)}>
              <Icon name={icon} /> {label}
            </button>
          ))}
        </nav>
        <Button className="sidebar-new" onClick={() => openComposer()}><Icon name="plus" size={18} /> New story</Button>
        <div className="aside-bottom">
          <div className="mini-profile"><Avatar person={me} size={34} /><span><strong>{me.name}</strong><small>Owner · Free plan</small></span></div>
          <button onClick={() => setScreen("landing")}><Icon name="logout" size={16} /> Back to website</button>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-header">
          <div className="app-header-title">
            <span className="mobile-logo"><Logo onClick={() => go({ name: "home" })} /></span>
            <h2>{title}</h2>
          </div>
          <div className="app-actions">
            <button className="icon-button" aria-label="Notifications" onClick={() => go({ name: "home" })}><Icon name="bell" /></button>
          </div>
        </header>
        <main>
          {view.name === "home" && <Home />}
          {view.name === "stories" && <Stories personId={view.personId} />}
          {view.name === "story" && <StoryDetail id={view.id} />}
          {view.name === "people" && <People />}
          {view.name === "family" && <Family />}
        </main>
      </div>

      <nav className="tabbar" aria-label="Main">
        {NAV.slice(0, 2).map(([id, icon, label]) => (
          <button key={id} className={active === id ? "active" : ""} onClick={() => go({ name: id } as View)}><Icon name={icon} /><span>{label}</span></button>
        ))}
        <button className="tab-new" onClick={() => openComposer()} aria-label="New story"><Icon name="plus" size={26} /></button>
        {NAV.slice(2).map(([id, icon, label]) => (
          <button key={id} className={active === id ? "active" : ""} onClick={() => go({ name: id } as View)}><Icon name={icon} /><span>{label}</span></button>
        ))}
      </nav>

      {composer && <NewStory />}
    </div>
  );
}
