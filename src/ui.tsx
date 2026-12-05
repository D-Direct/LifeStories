import { ButtonHTMLAttributes, ReactNode, useEffect, useState } from "react";
import { Audience, Person, SAMPLE_TRANSCRIPT, Voice, audienceLabel, duration, initials } from "./data";

const paths: Record<string, ReactNode> = {
  arrow: <path d="m9 18 6-6-6-6" />,
  back: <path d="m15 18-6-6 6-6" />,
  check: <path d="m5 12 4 4L19 6" />,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5a5.5 5.5 0 0 0 1.1-8.9Z" />,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
  book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z" /><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5" /></>,
  sparkles: <><path d="m12 3 1.3 3.7L17 8l-3.7 1.3L12 13l-1.3-3.7L7 8l3.7-1.3L12 3Z" /><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 14l.8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14Z" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
  play: <path d="m7 4 13 8-13 8V4Z" />,
  pause: <path d="M7 4h3v16H7zM14 4h3v16h-3z" />,
  stop: <rect x="6" y="6" width="12" height="12" rx="2" />,
  camera: <><path d="M14.5 4 16 7h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4l1.5-3h5Z" /><circle cx="12" cy="13" r="4" /></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  x: <path d="m6 6 12 12M18 6 6 18" />,
  logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  pen: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></>,
  share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></>,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></>,
  repeat: <><path d="m17 2 4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  copy: <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  message: <path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12Z" />,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  trash: <><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15" /></>,
};

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="logo" aria-label="LifeStories home">
      <span className="logo-mark"><span /></span>
      <span>Life<span>Stories</span></span>
    </button>
  );
}

export function Button({ children, variant = "primary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }) {
  return <button className={`btn btn-${variant} ${className}`} {...props}>{children}</button>;
}

export function Avatar({ person, size = 36 }: { person?: Person; size?: number }) {
  if (!person) return null;
  return (
    <span className={`avatar-dot tone-${person.passedAway ? "grey" : person.tone}`} style={{ width: size, height: size, fontSize: size * 0.36 }} title={person.name}>
      {initials(person.name)}
    </span>
  );
}

export function AvatarStack({ people, max = 4 }: { people: (Person | undefined)[]; max?: number }) {
  const list = people.filter(Boolean) as Person[];
  return (
    <span className="avatar-stack">
      {list.slice(0, max).map((p) => <Avatar key={p.id} person={p} size={28} />)}
      {list.length > max && <span className="avatar-more">+{list.length - max}</span>}
    </span>
  );
}

export function AudienceBadge({ audience, onClick }: { audience: Audience; onClick?: () => void }) {
  const icon = audience === "only_me" ? "lock" : audience === "family" ? "users" : "user";
  const Tag = onClick ? "button" : "span";
  return (
    <Tag className={`audience-badge aud-${audience}`} onClick={onClick}>
      <Icon name={icon} size={14} /> {audienceLabel[audience]}
    </Tag>
  );
}

export function Cover({ src, alt = "", className = "" }: { src?: string; alt?: string; className?: string }) {
  if (src) return <img className={`cover ${className}`} src={src} alt={alt} />;
  return (
    <div className={`cover cover-empty ${className}`} aria-hidden="true">
      <Icon name="mic" size={30} />
      <span>Told by voice</span>
    </div>
  );
}

export function Modal({ title, kicker, onClose, children, wide }: { title: string; kicker?: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? "modal-wide" : ""}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <div>{kicker && <span className="kicker">{kicker}</span>}<h2>{title}</h2></div>
          <button className="icon-plain" onClick={onClose} aria-label="Close"><Icon name="x" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className={`toggle ${on ? "on" : ""}`} onClick={() => onChange(!on)}><i /></button>;
}

export function VoicePlayer({ voice, showTranscript = true }: { voice: Voice; showTranscript?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [run, setRun] = useState(0);
  return (
    <div className="voice">
      <div className="voice-bar">
        <button
          className="voice-play"
          onClick={() => {
            if (!playing) setRun((r) => r + 1);
            setPlaying(!playing);
          }}
          aria-label={playing ? "Pause" : "Play voice recording"}
        >
          <Icon name={playing ? "pause" : "play"} size={16} />
        </button>
        <div className="voice-wave">
          <i key={run} className={playing ? "playing" : ""} style={{ animationDuration: `${Math.min(voice.duration, 12)}s` }} onAnimationEnd={() => setPlaying(false)} />
        </div>
        <span>{duration(voice.duration)}</span>
      </div>
      {showTranscript && voice.transcript && <p className="transcript">“{voice.transcript}”</p>}
    </div>
  );
}

export interface ComposerValue {
  text: string;
  voice?: Voice;
}

/** Write or record a story / memory. Recording is simulated in the prototype. */
export function Composer({ value, onChange, placeholder, transcript = SAMPLE_TRANSCRIPT }: { value: ComposerValue; onChange: (v: ComposerValue) => void; placeholder?: string; transcript?: string }) {
  const [mode, setMode] = useState<"write" | "voice">(value.voice ? "voice" : "write");
  const [recording, setRecording] = useState(false);
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    if (!recording) return;
    const t = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [recording]);

  const stop = () => {
    setRecording(false);
    onChange({ ...value, voice: { duration: Math.max(secs, 3), transcript } });
  };

  return (
    <div className="composer">
      <div className="segmented" role="tablist">
        <button type="button" role="tab" aria-selected={mode === "write"} className={mode === "write" ? "active" : ""} onClick={() => setMode("write")}><Icon name="pen" size={16} /> Write it</button>
        <button type="button" role="tab" aria-selected={mode === "voice"} className={mode === "voice" ? "active" : ""} onClick={() => setMode("voice")}><Icon name="mic" size={16} /> Say it</button>
      </div>
      {mode === "write" ? (
        <textarea rows={5} value={value.text} onChange={(e) => onChange({ ...value, text: e.target.value })} placeholder={placeholder || "What happened? What made it special?"} aria-label="Your story" />
      ) : value.voice && !recording ? (
        <div className="recorded">
          <VoicePlayer voice={value.voice} showTranscript={false} />
          <label>Transcript <small>(written for you; fix anything we got wrong)</small>
            <textarea rows={3} value={value.voice.transcript} onChange={(e) => onChange({ ...value, voice: { ...value.voice!, transcript: e.target.value } })} />
          </label>
          <button type="button" className="link-button" onClick={() => { onChange({ ...value, voice: undefined }); setSecs(0); }}><Icon name="trash" size={15} /> Record again</button>
        </div>
      ) : (
        <div className="recorder">
          <button type="button" className={`rec-button ${recording ? "on" : ""}`} onClick={() => (recording ? stop() : (setSecs(0), setRecording(true)))} aria-label={recording ? "Stop recording" : "Start recording"}>
            <Icon name={recording ? "stop" : "mic"} size={30} />
          </button>
          <strong>{recording ? `Recording… ${duration(secs)}` : "Tap to start talking"}</strong>
          <small>{recording ? "Tap again when you've finished." : "Just tell it the way you would tell it at the dinner table."}</small>
        </div>
      )}
    </div>
  );
}
