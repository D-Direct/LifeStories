import { ME, daysUntil, firstName, formatDate, nextOccurrence, occurrenceTitle, toISODate } from "../data";
import { useStore, visibleStories } from "../store";
import { Avatar, AvatarStack, Button, Cover, Icon } from "../ui";

export default function Home() {
  const { me, stories, series, suggestions, dismissSuggestion, openComposer, go, person, familyName } = useStore();
  const visible = visibleStories(stories);
  const recent = [...visible].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const upcoming = series
    .map((s) => {
      const list = stories.filter((x) => x.seriesId === s.id);
      const next = nextOccurrence(list);
      return next ? { series: s, ...next, days: daysUntil(next.date) } : null;
    })
    .filter(Boolean)
    .sort((a, b) => a!.days - b!.days) as { series: { id: string; title: string }; date: Date; number: number; days: number }[];

  const activity = visible
    .flatMap((s) => s.perspectives.filter((p) => p.personId !== ME).map((p) => ({ story: s, p })))
    .sort((a, b) => b.p.createdAt.localeCompare(a.p.createdAt))
    .slice(0, 3);
  const waiting = stories.flatMap((s) => s.requests.filter((r) => r.status === "waiting").map((r) => ({ story: s, r })));

  return (
    <div className="page">
      <section className="welcome">
        <div>
          <span className="eyebrow-small">{familyName}</span>
          <h1>{greeting}, {firstName(me.name)}.</h1>
          <p>Every story starts with a moment worth remembering.</p>
        </div>
      </section>

      {suggestions.length > 0 && (
        <section className="block">
          <div className="title-row">
            <div><span className="kicker purple-text"><Icon name="sparkles" size={14} /> Found in your photos</span><h2>Ready to become stories</h2></div>
          </div>
          <div className="suggestion-grid">
            {suggestions.map((g) => (
              <article className="suggestion" key={g.id}>
                <div className="suggestion-photos">
                  {g.photos.slice(0, 3).map((src, i) => <img key={i} src={src} alt="" />)}
                  <span className="photo-count"><Icon name="image" size={14} /> {g.count}</span>
                </div>
                <div className="suggestion-body">
                  <h3>{g.title}?</h3>
                  <p>{g.count} photos · {g.dateLabel} · {g.place}</p>
                  <div className="suggestion-actions">
                    <Button onClick={() => openComposer({ suggestion: g })}>Make it a story</Button>
                    <Button variant="ghost" onClick={() => dismissSuggestion(g.id)}>Not now</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="home-grid">
        <section className="block">
          <div className="title-row">
            <div><span className="kicker">Recently</span><h2>Family stories</h2></div>
            <button className="link-button" onClick={() => go({ name: "stories" })}>See all <Icon name="arrow" size={15} /></button>
          </div>
          <div className="story-grid">
            {recent.map((s) => (
              <button className="story-card" key={s.id} onClick={() => go({ name: "story", id: s.id })}>
                <Cover src={s.photos[0]} />
                <div>
                  <small>{formatDate(s.date, s.precision)}</small>
                  <h3>{s.title}</h3>
                  <div className="story-card-foot">
                    <AvatarStack people={s.peopleIds.map(person)} />
                    {s.perspectives.length > 0 && <span className="memory-count"><Icon name="message" size={14} /> {s.perspectives.length}</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <aside className="side-col">
          {upcoming.slice(0, 2).map((u) => (
            <div className="side-card upcoming" key={u.series.id}>
              <span className="kicker teal-text"><Icon name="calendar" size={14} /> Coming up</span>
              <h3>{occurrenceTitle(u.series.title, u.number)}</h3>
              <p>{formatDate(toISODate(u.date))} · in {u.days} days</p>
              <small>We'll remind the family two weeks before.</small>
            </div>
          ))}

          <div className="side-card">
            <span className="kicker peach-text"><Icon name="message" size={14} /> Family activity</span>
            {activity.length === 0 && waiting.length === 0 && <p className="muted">When relatives add memories, you'll see them here.</p>}
            {activity.map(({ story, p }) => (
              <button className="activity" key={p.id} onClick={() => go({ name: "story", id: story.id })}>
                <Avatar person={person(p.personId)} size={32} />
                <span><strong>{firstName(person(p.personId)?.name || "")}</strong> added {p.voice ? "a voice memory" : "a memory"} to <strong>{story.title}</strong></span>
              </button>
            ))}
            {waiting.map(({ story, r }) => (
              <button className="activity waiting" key={r.id} onClick={() => go({ name: "story", id: story.id })}>
                <Avatar person={person(r.personId)} size={32} />
                <span>Waiting for <strong>{firstName(person(r.personId)?.name || "")}</strong> to answer about <strong>{story.title}</strong></span>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
