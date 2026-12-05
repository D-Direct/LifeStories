import { useState } from "react";
import { Audience, DatePrecision, ME, STORY_TYPES, StoryType, firstName, toISODate, uid } from "../data";
import { useStore } from "../store";
import { Avatar, Button, Composer, ComposerValue, Icon, Modal, Toggle } from "../ui";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const STEPS = ["What happened", "Tell the story", "Who can see it"];

export default function NewStory() {
  const { composer, closeComposer, people, series, addSeries, addStory, dismissSuggestion, go, notify } = useStore();
  const suggestion = composer?.suggestion;
  const [step, setStep] = useState(0);

  const [photoList, setPhotoList] = useState<string[]>(suggestion?.photos || []);
  const [title, setTitle] = useState(suggestion?.title || "");
  const [date, setDate] = useState(suggestion?.date || toISODate(new Date()));
  const [unsure, setUnsure] = useState(false);
  const [precision, setPrecision] = useState<DatePrecision>("around");
  const [year, setYear] = useState(new Date().getFullYear() - 30);
  const [month, setMonth] = useState(1);
  const [place, setPlace] = useState(suggestion?.place || "");
  const [type, setType] = useState<StoryType | null>(suggestion?.type || null);
  const [peopleIds, setPeopleIds] = useState<string[]>([ME]);
  const [repeat, setRepeat] = useState(false);
  const [seriesId, setSeriesId] = useState<string>(series[0]?.id || "new");
  const [seriesTitle, setSeriesTitle] = useState("");
  const [story, setStory] = useState<ComposerValue>({ text: "" });
  const [audience, setAudience] = useState<Audience>("only_me");

  const extra = suggestion ? suggestion.count - suggestion.photos.length : 0;
  const finalDate = unsure ? `${year}-${String(precision === "month" ? month : 1).padStart(2, "0")}-01` : date;
  const finalPrecision: DatePrecision = unsure ? precision : "day";
  const canNext = step === 0 ? title.trim() && type && (!unsure || year > 1800) : true;

  const pickType = (t: StoryType) => {
    setType(t);
    if (t === "Birthday" || t === "Anniversary") {
      setRepeat(true);
      const main = people.find((p) => peopleIds.includes(p.id) && p.id !== ME);
      if (!seriesTitle) setSeriesTitle(main ? `${firstName(main.name)}'s ${t.toLowerCase()}` : t);
    }
  };

  const save = () => {
    let sid: string | undefined;
    if (repeat) {
      if (seriesId === "new" || !series.length) {
        sid = uid("ser");
        addSeries({ id: sid, title: seriesTitle.trim() || title.trim() });
      } else sid = seriesId;
    }
    const id = uid("s");
    addStory({
      id,
      title: title.trim(),
      date: finalDate,
      precision: finalPrecision,
      place: place.trim(),
      type: type!,
      peopleIds,
      photos: photoList,
      text: story.text.trim(),
      voice: story.voice,
      audience,
      selectedIds: [],
      ownerId: ME,
      seriesId: sid,
      perspectives: [],
      requests: [],
      createdAt: new Date().toISOString(),
    });
    if (suggestion) dismissSuggestion(suggestion.id);
    closeComposer();
    go({ name: "story", id });
    notify(audience === "only_me" ? "Story saved. Only you can see it for now." : "Story saved and shared with your family");
  };

  return (
    <Modal title={suggestion ? `Make "${suggestion.title}" a story` : "New story"} kicker={`Step ${step + 1} of 3 · ${STEPS[step]}`} onClose={closeComposer} wide>
      <div className="stepper">{STEPS.map((s, i) => <i key={s} className={i <= step ? "on" : ""} />)}</div>

      {step === 0 && (
        <div className="form-stack">
          <div className="field">
            <span className="field-label">Photos</span>
            <div className="photo-picker">
              {photoList.map((src, i) => (
                <div className="thumb" key={i}>
                  <img src={src} alt="" />
                  <button aria-label="Remove photo" onClick={() => setPhotoList((l) => l.filter((_, j) => j !== i))}><Icon name="x" size={14} /></button>
                </div>
              ))}
              {extra > 0 && <div className="thumb more">+{extra}</div>}
              <label className="thumb add">
                <Icon name="camera" size={22} />
                <span>Add</span>
                <input type="file" accept="image/*" multiple onChange={(e) => e.target.files && setPhotoList((l) => [...l, ...[...e.target.files!].map((f) => URL.createObjectURL(f))])} />
              </label>
            </div>
            {suggestion && <small className="hint"><Icon name="sparkles" size={13} /> We grouped these from your phone by date and place. Remove any that don't belong.</small>}
            {!suggestion && <small className="hint">Optional. Old stories can be told without photos.</small>}
          </div>

          <label>What happened?<input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Grandma's 80th birthday" /></label>

          <div className="field">
            <span className="field-label">What kind of moment?</span>
            <div className="chip-row">{STORY_TYPES.map((t) => <button key={t} type="button" className={`chip-btn ${type === t ? "on" : ""}`} onClick={() => pickType(t)}>{t}</button>)}</div>
          </div>

          <div className="two-col">
            <div>
              {!unsure ? (
                <label>When?<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
              ) : (
                <div className="field">
                  <span className="field-label">Roughly when?</span>
                  <div className="inline-inputs">
                    <select aria-label="How sure" value={precision} onChange={(e) => setPrecision(e.target.value as DatePrecision)}>
                      <option value="around">Around</option>
                      <option value="year">In</option>
                      <option value="month">In the month of</option>
                    </select>
                    {precision === "month" && <select aria-label="Month" value={month} onChange={(e) => setMonth(Number(e.target.value))}>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select>}
                    <input aria-label="Year" type="number" min={1800} max={2100} value={year} onChange={(e) => setYear(Number(e.target.value))} />
                  </div>
                </div>
              )}
              <label className="check-inline"><input type="checkbox" checked={unsure} onChange={(e) => setUnsure(e.target.checked)} /> I'm not sure of the exact date</label>
            </div>
            <label>Where?<input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="e.g. Grandma's house" /></label>
          </div>

          <div className="field">
            <span className="field-label">Who was there?</span>
            <div className="chip-row">
              {people.map((p) => (
                <button key={p.id} type="button" className={`chip-btn person ${peopleIds.includes(p.id) ? "on" : ""}`} onClick={() => setPeopleIds((x) => (x.includes(p.id) ? x.filter((i) => i !== p.id) : [...x, p.id]))}>
                  <Avatar person={p} size={22} /> {p.id === ME ? "Me" : firstName(p.name)}
                </button>
              ))}
            </div>
          </div>

          <div className="repeat-box">
            <div className="setting-row compact">
              <span className="round-icon"><Icon name="repeat" size={18} /></span>
              <div><strong>This happens every year</strong><p>Birthdays and anniversaries line up side by side, and we'll remind the family.</p></div>
              <Toggle on={repeat} onChange={setRepeat} label="Repeats every year" />
            </div>
            {repeat && (
              <div className="two-col">
                {series.length > 0 && (
                  <label>Add to<select value={seriesId} onChange={(e) => setSeriesId(e.target.value)}>
                    {series.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                    <option value="new">Something new…</option>
                  </select></label>
                )}
                {(seriesId === "new" || !series.length) && <label>Call it<input value={seriesTitle} onChange={(e) => setSeriesTitle(e.target.value)} placeholder="e.g. Ava's birthday" /></label>}
              </div>
            )}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="form-stack">
          <p className="muted">Tell it in your own words, or just talk. You can always come back and add more, and family can add their own memories later.</p>
          <Composer value={story} onChange={setStory} />
        </div>
      )}

      {step === 2 && (
        <div className="form-stack">
          <div className="radio-list">
            {([
              ["only_me", "lock", "Only me", "Keep it private for now. You can share it later."],
              ["family", "users", "My family", "Everyone in your family space can see it and add memories."],
            ] as [Audience, string, string, string][]).map(([value, icon, label, help]) => (
              <label key={value} className={`radio-card ${audience === value ? "checked" : ""}`}>
                <input type="radio" name="new-audience" checked={audience === value} onChange={() => setAudience(value)} />
                <span className="round-icon"><Icon name={icon} size={18} /></span>
                <span><strong>{label}</strong><small>{help}</small></span>
              </label>
            ))}
          </div>
          <small className="hint">To share with only some people, save it first, then choose Share on the story.</small>
        </div>
      )}

      <div className="form-actions">
        {step > 0 ? <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button> : <Button variant="ghost" onClick={closeComposer}>Cancel</Button>}
        <div className="form-actions-right">
          {step < 2 ? (
            <Button onClick={() => setStep(step + 1)} disabled={!canNext}>{step === 1 && !story.text.trim() && !story.voice ? "Skip, add it later" : "Continue"} <Icon name="arrow" size={16} /></Button>
          ) : (
            <Button onClick={save}><Icon name="check" size={16} /> Save story</Button>
          )}
        </div>
      </div>
    </Modal>
  );
}
