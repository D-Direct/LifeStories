import { useState } from "react";
import { Audience, ME, Story, firstName, formatDate, nextOccurrence, occurrenceTitle, toISODate, uid } from "../data";
import { useStore } from "../store";
import { AudienceBadge, Avatar, Button, Composer, ComposerValue, Cover, Icon, Modal, Toggle, VoicePlayer } from "../ui";

export default function StoryDetail({ id }: { id: string }) {
  const { stories, series, person, go, updateStory, notify, openContribute } = useStore();
  const story = stories.find((s) => s.id === id);
  const [sharing, setSharing] = useState(false);
  const [asking, setAsking] = useState(false);
  const [adding, setAdding] = useState(false);
  const [memory, setMemory] = useState<ComposerValue>({ text: "" });

  if (!story) return <div className="page"><p>Story not found.</p></div>;

  const mine = story.ownerId === ME;
  const owner = person(story.ownerId);
  const seriesInfo = series.find((s) => s.id === story.seriesId);
  const occurrences = story.seriesId ? stories.filter((s) => s.seriesId === story.seriesId).sort((a, b) => a.date.localeCompare(b.date)) : [];
  const firstYear = occurrences.length ? Number(occurrences[0].date.slice(0, 4)) : 0;
  const next = occurrences.length ? nextOccurrence(occurrences) : null;
  const waiting = story.requests.filter((r) => r.status === "waiting");

  const addPhotos = (files: FileList | null) => {
    if (!files?.length) return;
    const urls = [...files].map((f) => URL.createObjectURL(f));
    updateStory(story.id, (s) => ({ ...s, photos: [...s.photos, ...urls] }));
    notify(`${urls.length} ${urls.length === 1 ? "photo" : "photos"} added`);
  };

  const saveMemory = () => {
    if (!memory.text.trim() && !memory.voice) return;
    updateStory(story.id, (s) => ({ ...s, perspectives: [...s.perspectives, { id: uid("pv"), personId: ME, text: memory.text.trim() || undefined, voice: memory.voice, createdAt: new Date().toISOString() }] }));
    setMemory({ text: "" });
    setAdding(false);
    notify("Your memory was added under your name");
  };

  return (
    <div className="page story-page">
      <button className="back-link" onClick={() => go({ name: "stories" })}><Icon name="back" size={18} /> All stories</button>

      <section className="story-hero">
        <Cover src={story.photos[0]} alt={story.title} className="story-hero-cover" />
        <div className="story-hero-info">
          <span className="kicker">{story.type}</span>
          <h1>{story.title}</h1>
          <ul className="story-meta">
            <li><Icon name="calendar" size={16} /> {formatDate(story.date, story.precision)}</li>
            {story.place && <li><Icon name="pin" size={16} /> {story.place}</li>}
            {!mine && owner && <li><Icon name="user" size={16} /> Shared by {owner.name}</li>}
          </ul>
          <div className="people-row">
            {story.peopleIds.map((pid) => {
              const p = person(pid);
              return p ? <span className="chip" key={pid}><Avatar person={p} size={24} /> {firstName(p.name)}{p.passedAway ? " (in memory)" : ""}</span> : null;
            })}
          </div>
          <div className="story-actions">
            <AudienceBadge audience={story.audience} onClick={mine ? () => setSharing(true) : undefined} />
            {mine && <Button variant="secondary" onClick={() => setSharing(true)}><Icon name="share" size={17} /> Share</Button>}
            <Button variant="secondary" onClick={() => setAsking(true)}><Icon name="message" size={17} /> Ask a relative</Button>
          </div>
        </div>
      </section>

      {seriesInfo && (
        <section className="series-strip">
          <div className="series-head"><Icon name="repeat" size={16} /> <strong>{seriesInfo.title}</strong> <span>every year</span></div>
          <div className="series-items">
            {occurrences.map((o) => (
              <button key={o.id} className={`series-item ${o.id === story.id ? "current" : ""}`} onClick={() => go({ name: "story", id: o.id })}>
                <Cover src={o.photos[0]} />
                <span><strong>{occurrenceTitle(seriesInfo.title, Number(o.date.slice(0, 4)) - firstYear + 1).replace(/^.*?'s /, "")}</strong><small>{o.date.slice(0, 4)}</small></span>
              </button>
            ))}
            {next && (
              <div className="series-item upcoming-item">
                <span className="series-next"><Icon name="calendar" size={20} /></span>
                <span><strong>{occurrenceTitle(seriesInfo.title, next.number).replace(/^.*?'s /, "")}</strong><small>{formatDate(toISODate(next.date))}</small></span>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="block">
        <div className="title-row"><h2>Photos</h2><span className="muted">{story.photos.length}</span></div>
        <div className="photo-grid">
          {story.photos.map((src, i) => <img key={i} src={src} alt={`${story.title}, photo ${i + 1}`} />)}
          <label className="photo-add">
            <Icon name="plus" size={24} />
            <span>Add photos</span>
            <input type="file" accept="image/*" multiple onChange={(e) => addPhotos(e.target.files)} />
          </label>
        </div>
      </section>

      <section className="block story-body">
        <h2>The story</h2>
        <div className="story-author"><Avatar person={owner} size={30} /> <span>Told by <strong>{owner?.name}</strong></span></div>
        {story.voice && <VoicePlayer voice={story.voice} />}
        {story.text ? <p className="story-text">{story.text}</p> : !story.voice && <p className="muted">No story yet. {mine && "Add one so the family knows why this moment mattered."}</p>}
      </section>

      <section className="block memories">
        <div className="title-row">
          <div><span className="kicker peach-text">Family memories</span><h2>Everyone remembers it differently</h2></div>
        </div>
        <p className="muted">Each memory stays under the name of the person who shared it.</p>

        {story.perspectives.map((p) => {
          const author = person(p.personId);
          return (
            <article className="memory" key={p.id}>
              <Avatar person={author} size={40} />
              <div>
                <div className="memory-head">
                  <strong>{author?.name}</strong>
                  <span>{author?.relation}</span>
                  {p.viaLink && <span className="tag">Added from a link</span>}
                </div>
                {p.voice && <VoicePlayer voice={p.voice} />}
                {p.text && <p>{p.text}</p>}
              </div>
            </article>
          );
        })}

        {waiting.map((r) => {
          const p = person(r.personId);
          return (
            <article className="memory waiting-memory" key={r.id}>
              <Avatar person={p} size={40} />
              <div>
                <div className="memory-head"><strong>{p?.name}</strong><span className="tag tag-wait">Waiting for an answer</span></div>
                <p className="muted">You asked: “{r.question}”</p>
                <button className="link-button" onClick={() => openContribute(story.id, r.id)}><Icon name="eye" size={16} /> See what {firstName(p?.name || "")} sees (demo)</button>
              </div>
            </article>
          );
        })}

        {story.perspectives.length === 0 && waiting.length === 0 && !adding && (
          <div className="empty small">
            <p>No family memories yet. Add yours, or ask someone who was there.</p>
          </div>
        )}

        {adding ? (
          <div className="add-memory">
            <Composer value={memory} onChange={setMemory} placeholder="What do you remember about this?" />
            <div className="form-actions">
              <Button variant="ghost" onClick={() => setAdding(false)}>Cancel</Button>
              <Button onClick={saveMemory} disabled={!memory.text.trim() && !memory.voice}>Add my memory</Button>
            </div>
          </div>
        ) : (
          <div className="memory-actions">
            <Button variant="secondary" onClick={() => setAdding(true)}><Icon name="pen" size={16} /> Add your memory</Button>
            <Button variant="secondary" onClick={() => setAsking(true)}><Icon name="message" size={16} /> Ask a relative</Button>
          </div>
        )}
      </section>

      {sharing && <ShareDialog story={story} onClose={() => setSharing(false)} />}
      {asking && <AskDialog story={story} onClose={() => setAsking(false)} />}
    </div>
  );
}

function ShareDialog({ story, onClose }: { story: Story; onClose: () => void }) {
  const { people, updateStory, notify } = useStore();
  const [audience, setAudience] = useState<Audience>(story.audience);
  const [selected, setSelected] = useState<string[]>(story.selectedIds);
  const [tell, setTell] = useState(true);
  const members = people.filter((p) => p.id !== ME && (p.account === "joined" || p.account === "invited"));
  const options: [Audience, string, string, string][] = [
    ["only_me", "lock", "Only me", "Private. Nobody else can see it."],
    ["family", "users", "My family", `Everyone in the family (${members.length} people).`],
    ["selected", "user", "Selected people", "Choose exactly who can see it."],
  ];

  const save = () => {
    updateStory(story.id, (s) => ({ ...s, audience, selectedIds: audience === "selected" ? selected : [] }));
    const n = audience === "family" ? members.length : audience === "selected" ? selected.length : 0;
    notify(audience === "only_me" ? "This story is now private" : `Shared with ${n} ${n === 1 ? "person" : "people"}${tell ? " — they'll get an email" : ""}`);
    onClose();
  };

  return (
    <Modal title="Who can see this story?" kicker="Share privately" onClose={onClose}>
      <div className="radio-list">
        {options.map(([value, icon, label, help]) => (
          <label key={value} className={`radio-card ${audience === value ? "checked" : ""}`}>
            <input type="radio" name="audience" checked={audience === value} onChange={() => setAudience(value)} />
            <span className="round-icon"><Icon name={icon} size={18} /></span>
            <span><strong>{label}</strong><small>{help}</small></span>
          </label>
        ))}
      </div>
      {audience === "selected" && (
        <div className="check-list">
          {members.map((p) => (
            <label key={p.id} className="check-row">
              <input type="checkbox" checked={selected.includes(p.id)} onChange={(e) => setSelected((x) => (e.target.checked ? [...x, p.id] : x.filter((i) => i !== p.id)))} />
              <Avatar person={p} size={28} /> <span>{p.name}<small>{p.relation}</small></span>
            </label>
          ))}
        </div>
      )}
      {audience !== "only_me" && (
        <div className="setting-row compact"><div><strong>Let them know</strong><p>Send a short email that a new story was shared.</p></div><Toggle on={tell} onChange={setTell} label="Let them know" /></div>
      )}
      <div className="setting-row compact disabled"><span className="round-icon"><Icon name="link" size={18} /></span><div><strong>Private link for someone outside the family</strong><p>Coming later: a link that expires and can be switched off.</p></div></div>
      <div className="form-actions">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={save} disabled={audience === "selected" && selected.length === 0}>Save</Button>
      </div>
    </Modal>
  );
}

function AskDialog({ story, onClose }: { story: Story; onClose: () => void }) {
  const { people, updateStory, updatePerson, notify, openContribute } = useStore();
  const candidates = people.filter((p) => p.id !== ME && !p.minor && !p.passedAway);
  const [personId, setPersonId] = useState(candidates.find((p) => !story.perspectives.some((x) => x.personId === p.id))?.id || candidates[0]?.id);
  const [question, setQuestion] = useState("What do you remember about this day?");
  const [email, setEmail] = useState("");
  const [sentId, setSentId] = useState<string | null>(null);
  const chosen = people.find((p) => p.id === personId);

  const send = () => {
    if (!chosen) return;
    if (!chosen.email && email) updatePerson(chosen.id, { email });
    const id = uid("rq");
    updateStory(story.id, (s) => ({ ...s, requests: [...s.requests, { id, personId: chosen.id, question, status: "waiting", createdAt: new Date().toISOString() }] }));
    setSentId(id);
    notify(`Link sent to ${firstName(chosen.name)}`);
  };

  if (sentId && chosen) {
    return (
      <Modal title={`We've asked ${firstName(chosen.name)}`} kicker="Ask a relative" onClose={onClose}>
        <div className="sent-state">
          <span className="sent-icon"><Icon name="mail" size={28} /></span>
          <p>{firstName(chosen.name)} will get a private link to this story. They can answer by writing or by voice, without creating an account. The link works only for this story and expires in 30 days.</p>
          <div className="form-actions center">
            <Button variant="secondary" onClick={onClose}>Done</Button>
            <Button onClick={() => openContribute(story.id, sentId)}><Icon name="eye" size={16} /> See what {firstName(chosen.name)} sees</Button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title="Ask someone who was there" kicker="Ask a relative" onClose={onClose}>
      <p className="muted">They'll get a private link to “{story.title}” and can answer by writing or recording their voice. No account needed.</p>
      <div className="person-pick">
        {candidates.map((p) => (
          <button key={p.id} className={`person-option ${p.id === personId ? "checked" : ""}`} onClick={() => setPersonId(p.id)}>
            <Avatar person={p} size={36} />
            <span><strong>{firstName(p.name)}</strong><small>{p.relation.split(" (")[0]}</small></span>
            {story.perspectives.some((x) => x.personId === p.id) && <span className="tag">Answered</span>}
          </button>
        ))}
      </div>
      {chosen && !chosen.email && <label>{firstName(chosen.name)}'s email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" /></label>}
      {chosen && story.audience === "only_me" && <p className="note"><Icon name="lock" size={15} /> This story is private. {firstName(chosen.name)} will be able to see it through the link, and nobody else will.</p>}
      <label>Your question<textarea rows={2} value={question} onChange={(e) => setQuestion(e.target.value)} /></label>
      <div className="form-actions">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={send} disabled={!chosen || !question.trim() || (!chosen.email && !email.trim())}><Icon name="mail" size={16} /> Send the link</Button>
      </div>
    </Modal>
  );
}
