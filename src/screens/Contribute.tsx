import { useState } from "react";
import { firstName, formatDate, uid } from "../data";
import { useStore } from "../store";
import { Button, Composer, ComposerValue, Cover, Icon, Logo } from "../ui";

/** What a relative sees when they open an "Ask a relative" link. No account needed. */
export default function Contribute() {
  const { contribute, stories, person, me, updateStory, setScreen, go, notify } = useStore();
  const story = stories.find((s) => s.id === contribute?.storyId);
  const request = story?.requests.find((r) => r.id === contribute?.requestId);
  const relative = request ? person(request.personId) : undefined;
  const [answer, setAnswer] = useState<ComposerValue>({ text: "" });
  const [done, setDone] = useState(request?.status === "answered");

  const back = () => {
    setScreen("app");
    if (story) go({ name: "story", id: story.id });
  };

  if (!story || !request || !relative) {
    return <div className="contribute"><p>This link is no longer valid.</p><Button onClick={back}>Back</Button></div>;
  }

  const submit = () => {
    updateStory(story.id, (s) => ({
      ...s,
      perspectives: [...s.perspectives, { id: uid("pv"), personId: relative.id, text: answer.text.trim() || undefined, voice: answer.voice, createdAt: new Date().toISOString(), viaLink: true }],
      requests: s.requests.map((r) => (r.id === request.id ? { ...r, status: "answered" } : r)),
    }));
    setDone(true);
  };

  return (
    <div className="contribute">
      <div className="demo-banner">
        <Icon name="eye" size={16} /> Demo: this is what {firstName(relative.name)} sees after opening the link from their email. No account or app needed.
        <button onClick={back}>Back to {firstName(me.name)}'s view</button>
      </div>

      <header className="contribute-top"><Logo /></header>

      <main className="contribute-card">
        {done ? (
          <div className="sent-state">
            <span className="sent-icon green"><Icon name="heart" size={28} /></span>
            <h1>Thank you, {firstName(relative.name)}.</h1>
            <p>Your memory has been added to <strong>{story.title}</strong> under your name. {firstName(me.name)} and the family will be so glad you shared it.</p>
            <div className="join-nudge">
              <strong>Want to see all of the family's stories?</strong>
              <p>Join {firstName(me.name)}'s family space. It's free and takes a minute.</p>
              <Button variant="secondary" onClick={() => notify("Prototype: this would start a quick sign-up")}>Join the family</Button>
            </div>
            <Button onClick={() => { back(); notify(`${firstName(relative.name)}'s memory was added`); }}>Back to {firstName(me.name)}'s view (demo)</Button>
          </div>
        ) : (
          <>
            <p className="ask-from">{firstName(me.name)} asked you about a family memory</p>
            <div className="ask-story">
              <Cover src={story.photos[0]} />
              <div>
                <small>{formatDate(story.date, story.precision)}{story.place ? ` · ${story.place}` : ""}</small>
                <h1>{story.title}</h1>
              </div>
            </div>
            {story.photos.length > 1 && <div className="ask-photos">{story.photos.slice(1, 5).map((src, i) => <img key={i} src={src} alt="" />)}</div>}

            <blockquote className="ask-question">“{request.question}”</blockquote>

            <Composer value={answer} onChange={setAnswer} placeholder="Write whatever you remember, big or small…" />

            <div className="answer-as">Sharing as <strong>{relative.name}</strong>. Only {firstName(me.name)}'s family can see your answer.</div>
            <Button className="full" onClick={submit} disabled={!answer.text.trim() && !answer.voice}>Share my memory <Icon name="arrow" size={16} /></Button>
          </>
        )}
      </main>
    </div>
  );
}
