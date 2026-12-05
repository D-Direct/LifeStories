import { createContext, ReactNode, useCallback, useContext, useRef, useState } from "react";
import { ME, Person, Series, Story, Suggestion, seedPeople, seedSeries, seedStories, seedSuggestions } from "./data";

export type Screen = "landing" | "login" | "signup" | "setup" | "app" | "contribute";
export type View =
  | { name: "home" }
  | { name: "stories"; personId?: string }
  | { name: "story"; id: string }
  | { name: "people" }
  | { name: "family" };

export interface NewStoryOptions {
  suggestion?: Suggestion;
}

interface Store {
  screen: Screen;
  setScreen: (s: Screen) => void;
  view: View;
  go: (v: View) => void;
  familyName: string;
  setFamilyName: (n: string) => void;
  me: Person;
  people: Person[];
  person: (id: string) => Person | undefined;
  addPeople: (p: Person[]) => void;
  updatePerson: (id: string, patch: Partial<Person>) => void;
  stories: Story[];
  addStory: (s: Story) => void;
  updateStory: (id: string, fn: (s: Story) => Story) => void;
  series: Series[];
  addSeries: (s: Series) => void;
  suggestions: Suggestion[];
  dismissSuggestion: (id: string) => void;
  composer: NewStoryOptions | null;
  openComposer: (o?: NewStoryOptions) => void;
  closeComposer: () => void;
  contribute: { storyId: string; requestId: string } | null;
  openContribute: (storyId: string, requestId: string) => void;
  toast: string | null;
  notify: (msg: string) => void;
}

const Ctx = createContext<Store | null>(null);

/** Demo deep links for team reviews: #signup, #setup, #app, #stories, #people, #family, #story/<id>. */
function fromHash(): { screen: Screen; view: View } {
  const h = window.location.hash.replace(/^#\/?/, "");
  if (h.startsWith("story/")) return { screen: "app", view: { name: "story", id: h.slice(6) } };
  if (["stories", "people", "family"].includes(h)) return { screen: "app", view: { name: h } as View };
  if (["login", "signup", "setup", "app"].includes(h)) return { screen: h as Screen, view: { name: "home" } };
  return { screen: "landing", view: { name: "home" } };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(fromHash);
  const [screen, setScreenState] = useState<Screen>(initial.screen);
  const [view, setView] = useState<View>(initial.view);
  const [familyName, setFamilyName] = useState("The Morgan Family");
  const [people, setPeople] = useState<Person[]>(seedPeople);
  const [stories, setStories] = useState<Story[]>(seedStories);
  const [series, setSeries] = useState<Series[]>(seedSeries);
  const [suggestions, setSuggestions] = useState<Suggestion[]>(seedSuggestions);
  const [composer, setComposer] = useState<NewStoryOptions | null>(null);
  const [contribute, setContribute] = useState<Store["contribute"]>(null);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const setScreen = (s: Screen) => {
    setScreenState(s);
    window.scrollTo(0, 0);
  };

  const go = (v: View) => {
    setView(v);
    window.scrollTo(0, 0);
  };

  const store: Store = {
    screen,
    setScreen,
    view,
    go,
    familyName,
    setFamilyName,
    me: people.find((p) => p.id === ME)!,
    people,
    person: (id) => people.find((p) => p.id === id),
    addPeople: (p) => setPeople((x) => [...x, ...p]),
    updatePerson: (id, patch) => setPeople((x) => x.map((p) => (p.id === id ? { ...p, ...patch } : p))),
    stories,
    addStory: (s) => setStories((x) => [s, ...x]),
    updateStory: (id, fn) => setStories((x) => x.map((s) => (s.id === id ? fn(s) : s))),
    series,
    addSeries: (s) => setSeries((x) => [...x, s]),
    suggestions,
    dismissSuggestion: (id) => setSuggestions((x) => x.filter((s) => s.id !== id)),
    composer,
    openComposer: (o = {}) => setComposer(o),
    closeComposer: () => setComposer(null),
    contribute,
    openContribute: (storyId, requestId) => {
      setContribute({ storyId, requestId });
      setScreen("contribute");
    },
    toast,
    notify,
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
}

/** Stories the current user is allowed to see (mirrors the access rules in docs/04-data-model.md). */
export function visibleStories(stories: Story[]) {
  return stories.filter((s) => s.ownerId === ME || s.audience === "family" || (s.audience === "selected" && s.selectedIds.includes(ME)));
}
