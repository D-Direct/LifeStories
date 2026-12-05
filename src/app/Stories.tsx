import { useState } from "react";
import { STORY_TYPES, StoryType, formatDate } from "../data";
import { useStore, visibleStories } from "../store";
import { AudienceBadge, AvatarStack, Button, Cover, Icon } from "../ui";

export default function Stories({ personId }: { personId?: string }) {
  const { stories, people, person, go, openComposer } = useStore();
  const [type, setType] = useState<StoryType | "All">("All");
  const [layout, setLayout] = useState<"timeline" | "album">("timeline");

  const list = visibleStories(stories)
    .filter((s) => (type === "All" || s.type === type) && (!personId || s.peopleIds.includes(personId)))
    .sort((a, b) => b.date.localeCompare(a.date));
  const years = [...new Set(list.map((s) => s.date.slice(0, 4)))];
  const typesUsed = STORY_TYPES.filter((t) => visibleStories(stories).some((s) => s.type === t));
  const who = personId ? person(personId) : undefined;

  return (
    <div className="page">
      <div className="view-hero">
        <div>
          <span className="kicker">Your family, story by story</span>
          <h1>{who ? `Stories with ${who.name.split(" ")[0]}` : "Stories"}</h1>
          <p>{list.length} {list.length === 1 ? "story" : "stories"}{who ? "" : " your family has shared, plus your private ones"}.</p>
        </div>
        <Button onClick={() => openComposer()}><Icon name="plus" size={17} /> New story</Button>
      </div>

      <div className="toolbar">
        <div className="filter-row">
          <button className={type === "All" ? "active" : ""} onClick={() => setType("All")}>All</button>
          {typesUsed.map((t) => <button key={t} className={type === t ? "active" : ""} onClick={() => setType(t)}>{t}</button>)}
        </div>
        <div className="toolbar-right">
          <select aria-label="Filter by person" value={personId || ""} onChange={(e) => go({ name: "stories", personId: e.target.value || undefined })}>
            <option value="">Everyone</option>
            {people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <div className="segmented small">
            <button className={layout === "timeline" ? "active" : ""} onClick={() => setLayout("timeline")} aria-label="Timeline view"><Icon name="list" size={16} /></button>
            <button className={layout === "album" ? "active" : ""} onClick={() => setLayout("album")} aria-label="Album view"><Icon name="grid" size={16} /></button>
          </div>
        </div>
      </div>

      {list.length === 0 && (
        <div className="empty">
          <Icon name="book" size={30} />
          <h3>No stories here yet</h3>
          <p>Try a different filter, or create the first one.</p>
          <Button onClick={() => openComposer()}>New story</Button>
        </div>
      )}

      {layout === "timeline" ? (
        years.map((y) => (
          <section className="year-group" key={y}>
            <h2 className="year-label">{y}</h2>
            {list.filter((s) => s.date.startsWith(y)).map((s) => (
              <button className="timeline-card" key={s.id} onClick={() => go({ name: "story", id: s.id })}>
                <Cover src={s.photos[0]} />
                <div className="timeline-body">
                  <small>{formatDate(s.date, s.precision)} · {s.type}{s.place ? ` · ${s.place}` : ""}</small>
                  <h3>{s.title}</h3>
                  <p>{s.text || s.voice?.transcript}</p>
                  <div className="timeline-foot">
                    <AvatarStack people={s.peopleIds.map(person)} />
                    {s.perspectives.length > 0 && <span className="memory-count"><Icon name="message" size={14} /> {s.perspectives.length} {s.perspectives.length === 1 ? "memory" : "memories"}</span>}
                    {s.seriesId && <span className="series-tag"><Icon name="repeat" size={14} /> Every year</span>}
                    <AudienceBadge audience={s.audience} />
                  </div>
                </div>
              </button>
            ))}
          </section>
        ))
      ) : (
        <div className="album-grid">
          {list.flatMap((s) =>
            (s.photos.length ? s.photos : [undefined]).map((src, i) => (
              <button key={`${s.id}-${i}`} className="album-tile" onClick={() => go({ name: "story", id: s.id })}>
                <Cover src={src} />
                <span>{s.title}</span>
              </button>
            )),
          )}
        </div>
      )}
    </div>
  );
}
