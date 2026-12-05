import { useState } from "react";
import { ME, Person, Role, uid } from "../data";
import { useStore } from "../store";
import { Avatar, Button, Icon, Logo, Toggle } from "../ui";

interface InviteRow {
  name: string;
  email: string;
  relation: string;
  role: Role;
}

const blank = (): InviteRow => ({ name: "", email: "", relation: "", role: "member" });

export default function Setup() {
  const { setScreen, familyName, setFamilyName, me, updatePerson, people, addPeople, notify } = useStore();
  const [step, setStep] = useState(1);
  const [family, setFamily] = useState(familyName);
  const [name, setName] = useState(me.name);
  const [rows, setRows] = useState<InviteRow[]>([blank()]);
  const [reminders, setReminders] = useState(true);
  const [activity, setActivity] = useState(true);
  const existing = people.filter((p) => p.id !== ME && (p.account === "joined" || p.account === "invited"));

  const setRow = (i: number, patch: Partial<InviteRow>) => setRows((r) => r.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  const finish = () => {
    setFamilyName(family.trim() || "Our Family");
    if (name.trim()) updatePerson(ME, { name: name.trim() });
    const invites: Person[] = rows
      .filter((r) => r.name.trim() && r.email.trim())
      .map((r) => ({ id: uid("p"), name: r.name.trim(), email: r.email.trim(), relation: r.relation.trim() || "Family", role: r.role, account: "invited", tone: "gold" }));
    if (invites.length) addPeople(invites);
    setScreen("app");
    notify(invites.length ? `Invitations sent to ${invites.length} ${invites.length === 1 ? "person" : "people"}` : "Your family space is ready");
  };

  return (
    <div className="onboarding">
      <header><Logo /><span>Step {step} of 3</span></header>
      <div className="progress"><i style={{ width: `${(step / 3) * 100}%` }} /></div>
      <main>
        {step === 1 && (
          <div className="setup-card">
            <span className="setup-icon blue"><Icon name="home" /></span>
            <span className="kicker">Create your family space</span>
            <h1>What should we call your family?</h1>
            <p>This is the private space where your family's stories will live. Only people you invite can join.</p>
            <div className="form-stack">
              <label>Family name<input value={family} onChange={(e) => setFamily(e.target.value)} placeholder="The Morgan Family" /></label>
              <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="setup-card">
            <span className="setup-icon purple"><Icon name="users" /></span>
            <span className="kicker">Invite your family</span>
            <h1>Who should be part of it?</h1>
            <p>Invite the people who share your memories. They can add their own photos and stories. You can also do this later.</p>

            <div className="existing-members">
              <small>Already in this demo family</small>
              <div>{existing.map((p) => <span key={p.id} className="chip"><Avatar person={p} size={24} /> {p.name.split(" ")[0]} · {p.relation.split(" (")[0]}</span>)}</div>
            </div>

            <div className="invite-rows">
              {rows.map((r, i) => (
                <div className="invite-row-form" key={i}>
                  <input aria-label="Name" placeholder="Name" value={r.name} onChange={(e) => setRow(i, { name: e.target.value })} />
                  <input aria-label="Email" type="email" placeholder="Email" value={r.email} onChange={(e) => setRow(i, { email: e.target.value })} />
                  <input aria-label="Relationship" placeholder="Relationship (e.g. Aunt)" value={r.relation} onChange={(e) => setRow(i, { relation: e.target.value })} />
                  <select aria-label="Role" value={r.role} onChange={(e) => setRow(i, { role: e.target.value as Role })}>
                    <option value="member">Can add stories</option>
                    <option value="viewer">Can view and add memories</option>
                  </select>
                </div>
              ))}
              <button className="link-button" onClick={() => setRows((r) => [...r, blank()])}><Icon name="plus" size={16} /> Add another person</button>
            </div>

            <button className="copy-link" onClick={() => notify("Invite link copied. Anyone with it can ask to join; you approve them.")}>
              <Icon name="link" size={18} />
              <span><strong>Or share an invite link</strong><small>Send it on WhatsApp, text or email</small></span>
              <Icon name="copy" size={18} />
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="setup-card finish-card">
            <span className="setup-icon green"><Icon name="shield" /></span>
            <span className="kicker">You're in control</span>
            <h1>Private first. Share when you're ready.</h1>
            <p>We've chosen privacy-friendly settings. You can change them anytime.</p>
            <div className="setting-row"><span className="round-icon"><Icon name="lock" /></span><div><strong>New stories</strong><p>Start as visible only to you. You choose who sees each one.</p></div><b>Only me</b></div>
            <div className="setting-row"><span className="round-icon"><Icon name="calendar" /></span><div><strong>Birthday and anniversary reminders</strong><p>An email two weeks before recurring family dates.</p></div><Toggle on={reminders} onChange={setReminders} label="Reminders" /></div>
            <div className="setting-row"><span className="round-icon"><Icon name="bell" /></span><div><strong>When family adds a memory</strong><p>A short email when someone adds to a story you're in.</p></div><Toggle on={activity} onChange={setActivity} label="Family activity emails" /></div>
            <div className="privacy-note"><Icon name="shield" size={18} /><p><strong>Your data stays yours.</strong> Export or delete everything whenever you choose. No ads, and we never sell your information.</p></div>
          </div>
        )}

        <div className="setup-actions">
          {step > 1 ? <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button> : <span />}
          <div className="setup-actions-right">
            {step === 2 && <Button variant="ghost" onClick={() => setStep(3)}>Skip for now</Button>}
            <Button onClick={() => (step < 3 ? setStep(step + 1) : finish())}>{step === 3 ? "Open our family album" : step === 2 ? "Send invites" : "Continue"} <Icon name="arrow" size={16} /></Button>
          </div>
        </div>
      </main>
    </div>
  );
}
