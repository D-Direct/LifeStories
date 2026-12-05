import { FormEvent, useState } from "react";
import { useStore } from "../store";
import { Button, Icon, Logo } from "../ui";

export default function Auth({ mode }: { mode: "login" | "signup" }) {
  const { setScreen } = useStore();
  const signup = mode === "signup";
  const [sent, setSent] = useState("");
  const next = () => setScreen(signup ? "setup" : "app");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email") as string;
    setSent(email || "you@example.com");
  };

  return (
    <div className="auth-page">
      <div className="auth-top">
        <Logo onClick={() => setScreen("landing")} />
        <button onClick={() => setScreen("landing")} aria-label="Close"><Icon name="x" /></button>
      </div>
      <div className="auth-shell">
        <div className="auth-intro">
          <span className="kicker">{signup ? "Your family album starts here" : "Welcome back"}</span>
          <h1>{signup ? "Start your family's LifeStory." : "Your family's stories are waiting."}</h1>
          <p>{signup ? "Create a private home for your family's photos and the stories behind them." : "See what your family has added since you were last here."}</p>
          <div className="auth-quote"><Icon name="shield" /><p><strong>Private by default</strong><br />Every new story starts as Only me. You decide what to share, and with whom.</p></div>
        </div>
        <div className="auth-card">
          {sent ? (
            <div className="sent-state">
              <span className="sent-icon"><Icon name="mail" size={28} /></span>
              <h2>Check your email</h2>
              <p>We sent a sign-in link to <strong>{sent}</strong>. It works once and expires in 15 minutes. No password needed.</p>
              <Button onClick={next}>Open the link (demo) <Icon name="arrow" size={16} /></Button>
              <button className="link-button" onClick={() => setSent("")}>Use a different email</button>
            </div>
          ) : (
            <>
              <h2>{signup ? "Create your account" : "Sign in to LifeStories"}</h2>
              <p>{signup ? "It takes less than a minute." : "We'll email you a sign-in link."}</p>
              <div className="social-buttons">
                <button onClick={next}><b>G</b> Continue with Google</button>
                <button onClick={next}><b>●</b> Continue with Apple</button>
              </div>
              <div className="divider"><span>or use your email</span></div>
              <form onSubmit={submit}>
                {signup && <label>Your name<input name="name" placeholder="Alex Morgan" autoComplete="name" /></label>}
                <label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" /></label>
                <Button type="submit">Email me a sign-in link <Icon name="arrow" size={16} /></Button>
              </form>
              <p className="switch-auth">
                {signup ? "Already have an account?" : "New to LifeStories?"}{" "}
                <button onClick={() => setScreen(signup ? "login" : "signup")}>{signup ? "Sign in" : "Create an account"}</button>
              </p>
              <small>Prototype: nothing is sent or stored.</small>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
