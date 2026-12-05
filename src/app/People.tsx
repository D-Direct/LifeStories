import { useState } from "react";
import { Person, uid } from "../data";
import { useStore, visibleStories } from "../store";
import { Avatar, Button, Icon, Modal } from "../ui";

const statusLabel = (p: Person) =>
  p.account === "you" ? "You" : p.passedAway ? "In memory" : p.minor ? "Child · no account" : p.account === "joined" ? "Has joined" : p.account === "invited" ? "Invited" : "No account";

export default function People() {
  const { people, stories, go } = useStore();
  const [adding, setAdding] = useState(false);
  const visible = visibleStories(stories);

  return (
    <div className="page">
      <div className="view-hero">
        <div>
          <span className="kicker">Everyone in your stories</span>
          <h1>People</h1>
          <p>Include everyone, even people without an account: children, grandparents, and those no longer with us.</p>
        </div>
        <Button onClick={() => setAdding(true)}><Icon name="plus" size={17} /> Add a person</Button>
      </div>

      <div className="people-grid">
        {people.map((p) => {
          const count = visible.filter((s) => s.peopleIds.includes(p.id)).length;
          return (
            <button key={p.id} className={`person-card ${p.passedAway ? "in-memory" : ""}`} onClick={() => go({ name: "stories", personId: p.id })}>
              <Avatar person={p} size={64} />
              <strong>{p.name}</strong>
              <small>{p.relation}</small>
              <span className={`status status-${p.passedAway ? "memory" : p.account}`}>{statusLabel(p)}</span>
              <span className="person-count">{count} {count === 1 ? "story" : "stories"} <Icon name="arrow" size={14} /></span>
            </button>
          );
        })}
      </div>

      {adding && <AddPerson onClose={() => setAdding(false)} />}
    </div>
  );
}

function AddPerson({ onClose }: { onClose: () => void }) {
  const { addPeople, notify } = useStore();
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [kind, setKind] = useState<"invite" | "minor" | "memory" | "none">("invite");
  const [email, setEmail] = useState("");

  const save = () => {
    addPeople([
      {
        id: uid("p"),
        name: name.trim(),
        relation: relation.trim() || "Family",
        tone: "purple",
        account: kind === "invite" ? "invited" : "none",
        role: kind === "invite" ? "member" : undefined,
        email: kind === "invite" ? email.trim() : undefined,
        minor: kind === "minor",
        passedAway: kind === "memory",
      },
    ]);
    notify(kind === "invite" ? `Invitation sent to ${name.trim()}` : `${name.trim()} added to your family`);
    onClose();
  };

  return (
    <Modal title="Add a person" kicker="People" onClose={onClose}>
      <div className="form-stack">
        <div className="two-col">
          <label>Name<input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /></label>
          <label>Relationship<input value={relation} onChange={(e) => setRelation(e.target.value)} placeholder="e.g. Aunt, Cousin" /></label>
        </div>
        <div className="radio-list">
          {([
            ["invite", "mail", "Invite them to join", "They can add stories and memories."],
            ["minor", "user", "A child", "Tag them in stories. Children don't get an account or emails."],
            ["memory", "heart", "Someone no longer with us", "Keep their stories and tag them as 'in memory'."],
            ["none", "user", "Just add them", "Tag them in stories without inviting them."],
          ] as const).map(([value, icon, label, help]) => (
            <label key={value} className={`radio-card ${kind === value ? "checked" : ""}`}>
              <input type="radio" name="kind" checked={kind === value} onChange={() => setKind(value)} />
              <span className="round-icon"><Icon name={icon} size={18} /></span>
              <span><strong>{label}</strong><small>{help}</small></span>
            </label>
          ))}
        </div>
        {kind === "invite" && <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" /></label>}
      </div>
      <div className="form-actions">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={save} disabled={!name.trim() || (kind === "invite" && !email.trim())}>{kind === "invite" ? "Send invite" : "Add person"}</Button>
      </div>
    </Modal>
  );
}
