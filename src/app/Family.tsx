import { useState } from "react";
import { ME, Role, uid } from "../data";
import { useStore } from "../store";
import { Avatar, Button, Icon } from "../ui";

const ROLE_HELP: [Role, string, string][] = [
  ["owner", "Owner", "Manages the family space, invites people and changes roles."],
  ["member", "Member", "Adds stories and photos, and adds their own memories."],
  ["viewer", "Viewer", "Sees shared stories and adds their own memories."],
];

export default function Family() {
  const { people, familyName, updatePerson, addPeople, notify } = useStore();
  const members = people.filter((p) => p.account === "you" || p.account === "joined" || p.account === "invited");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<Role>("member");

  const invite = () => {
    addPeople([{ id: uid("p"), name: name.trim() || email.split("@")[0], email: email.trim(), relation: "Family", tone: "gold", account: "invited", role }]);
    notify(`Invitation sent to ${email.trim()}`);
    setEmail("");
    setName("");
  };

  return (
    <div className="page">
      <div className="view-hero">
        <div>
          <span className="kicker">Your private family space</span>
          <h1>{familyName}</h1>
          <p>Only the people here can see stories shared with the family.</p>
        </div>
        <Button variant="secondary" onClick={() => notify("Invite link copied. You approve everyone who asks to join.")}><Icon name="link" size={17} /> Copy invite link</Button>
      </div>

      <div className="family-layout">
        <section className="block card">
          <h2>Members <span className="muted">({members.length})</span></h2>
          <div className="member-table">
            {members.map((p) => (
              <div className="member-row" key={p.id}>
                <Avatar person={p} size={40} />
                <span className="member-name"><strong>{p.name}{p.id === ME ? " (you)" : ""}</strong><small>{p.relation}{p.email ? ` · ${p.email}` : ""}</small></span>
                {p.account === "invited" && <span className="tag tag-wait">Invite pending</span>}
                {p.role === "owner" ? (
                  <span className="role-fixed">Owner</span>
                ) : (
                  <select aria-label={`Role for ${p.name}`} value={p.role} onChange={(e) => { updatePerson(p.id, { role: e.target.value as Role }); notify(`${p.name} is now a ${e.target.value}`); }}>
                    <option value="member">Member</option>
                    <option value="viewer">Viewer</option>
                  </select>
                )}
                {p.account === "invited" && <button className="link-button" onClick={() => notify(`Invitation re-sent to ${p.email}`)}>Resend</button>}
              </div>
            ))}
          </div>
        </section>

        <aside className="side-col">
          <section className="block card">
            <h2>Invite someone</h2>
            <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" /></label>
            <label>Name <small>(optional)</small><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Their name" /></label>
            <label>They can<select value={role} onChange={(e) => setRole(e.target.value as Role)}>
              <option value="member">Add stories (Member)</option>
              <option value="viewer">View and add memories (Viewer)</option>
            </select></label>
            <Button onClick={invite} disabled={!email.includes("@")}><Icon name="mail" size={16} /> Send invite</Button>
          </section>
          <section className="block card roles">
            <h2>What each role can do</h2>
            {ROLE_HELP.map(([r, label, help]) => <p key={r}><strong>{label}</strong><br />{help}</p>)}
            <p className="muted small">Every story also has its own setting for who can see it. New stories start as Only me.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
