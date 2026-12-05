// Prototype data model. Mirrors docs/04-data-model.md (Stage 1), simplified for an in-browser demo.

export type Role = "owner" | "member" | "viewer";
export type Audience = "only_me" | "family" | "selected";
export type DatePrecision = "day" | "month" | "year" | "around";
export type AccountStatus = "you" | "joined" | "invited" | "none";

export const STORY_TYPES = ["Birthday", "Anniversary", "Wedding", "New baby", "Graduation", "Trip", "Celebration", "Everyday", "Other"] as const;
export type StoryType = (typeof STORY_TYPES)[number];

export interface Person {
  id: string;
  name: string;
  relation: string;
  tone: string;
  account: AccountStatus;
  role?: Role;
  email?: string;
  minor?: boolean;
  passedAway?: boolean;
}

export interface Voice {
  duration: number;
  transcript: string;
}

export interface Perspective {
  id: string;
  personId: string;
  text?: string;
  voice?: Voice;
  createdAt: string;
  viaLink?: boolean;
}

export interface AskRequest {
  id: string;
  personId: string;
  question: string;
  status: "waiting" | "answered";
  createdAt: string;
}

export interface Series {
  id: string;
  title: string;
}

export interface Story {
  id: string;
  title: string;
  date: string;
  precision: DatePrecision;
  place: string;
  type: StoryType;
  peopleIds: string[];
  photos: string[];
  text: string;
  voice?: Voice;
  audience: Audience;
  selectedIds: string[];
  ownerId: string;
  seriesId?: string;
  perspectives: Perspective[];
  requests: AskRequest[];
  createdAt: string;
}

export interface Suggestion {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  place: string;
  count: number;
  type: StoryType;
  photos: string[];
}

const u = (id: string, w = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  hero: u("photo-1529333166437-7750a6dd5a70", 1200),
  car: u("photo-1494976388531-d1058494cdd8"),
  coast: u("photo-1507525428034-b723cf961d3e"),
  family: u("photo-1609220136736-443140cffec6"),
  dog: u("photo-1552053831-71594a27632d", 800),
};

export const ME = "p-alex";

export const seedPeople: Person[] = [
  { id: ME, name: "Alex Morgan", relation: "You", tone: "blue", account: "you", role: "owner", email: "alex@example.com" },
  { id: "p-jamie", name: "Jamie Morgan", relation: "Partner", tone: "purple", account: "joined", role: "member", email: "jamie@example.com" },
  { id: "p-ava", name: "Ava Morgan", relation: "Daughter", tone: "peach", account: "none", minor: true },
  { id: "p-louise", name: "Louise Morgan", relation: "Grandma (Alex's mum)", tone: "teal", account: "joined", role: "member", email: "louise@example.com" },
  { id: "p-daniel", name: "Daniel Morgan", relation: "Brother", tone: "gold", account: "invited", role: "viewer", email: "daniel@example.com" },
  { id: "p-tom", name: "Tom Morgan", relation: "Grandpa", tone: "grey", account: "none", passedAway: true },
];

export const seedSeries: Series[] = [{ id: "ser-ava", title: "Ava's birthday" }];

export const seedStories: Story[] = [
  {
    id: "s-ava2",
    title: "Ava's 2nd birthday",
    date: "2026-03-12",
    precision: "day",
    place: "Home, in the backyard",
    type: "Birthday",
    peopleIds: ["p-ava", ME, "p-jamie", "p-louise"],
    photos: [photos.hero, photos.family],
    text: "A small party in the backyard with a rainbow cake that Jamie stayed up until midnight to finish. Ava wore her new yellow dress and refused to take off the paper crown for the rest of the weekend.",
    audience: "family",
    selectedIds: [],
    ownerId: ME,
    seriesId: "ser-ava",
    perspectives: [
      {
        id: "pv-1",
        personId: "p-louise",
        voice: { duration: 48, transcript: "She blew the candles out before we had even finished singing, then looked around at all of us so proudly. It reminded me of Alex at that age — exactly the same look." },
        createdAt: "2026-03-14T09:20:00Z",
        viaLink: true,
      },
      { id: "pv-2", personId: "p-jamie", text: "The cake leaned to one side the whole afternoon and nobody cared. Best kitchen disaster I've ever had.", createdAt: "2026-03-13T20:05:00Z" },
    ],
    requests: [],
    createdAt: "2026-03-12T18:00:00Z",
  },
  {
    id: "s-ava1",
    title: "Ava's 1st birthday",
    date: "2025-03-12",
    precision: "day",
    place: "Grandma's house",
    type: "Birthday",
    peopleIds: ["p-ava", ME, "p-jamie", "p-louise", "p-daniel"],
    photos: [photos.family],
    text: "Her first birthday at Grandma's house. She was more interested in the wrapping paper than any of the presents.",
    audience: "family",
    selectedIds: [],
    ownerId: ME,
    seriesId: "ser-ava",
    perspectives: [],
    requests: [],
    createdAt: "2025-03-12T18:00:00Z",
  },
  {
    id: "s-biscuit",
    title: "Biscuit comes home",
    date: "2025-09-14",
    precision: "day",
    place: "Home",
    type: "Everyday",
    peopleIds: [ME, "p-jamie", "p-ava"],
    photos: [photos.dog],
    text: "The first afternoon with our puppy. Tiny paws on every surface and a feeling that our family had just grown.",
    audience: "family",
    selectedIds: [],
    ownerId: ME,
    perspectives: [],
    requests: [],
    createdAt: "2025-09-14T18:00:00Z",
  },
  {
    id: "s-trip",
    title: "Our first road trip along the coast",
    date: "2024-06-22",
    precision: "month",
    place: "The coast road",
    type: "Trip",
    peopleIds: [ME, "p-jamie"],
    photos: [photos.coast],
    text: "No plans, no rush — just the coast ahead and our favourite songs playing.",
    audience: "only_me",
    selectedIds: [],
    ownerId: ME,
    perspectives: [],
    requests: [],
    createdAt: "2024-06-25T18:00:00Z",
  },
  {
    id: "s-car",
    title: "A new car, finally",
    date: "2024-04-03",
    precision: "day",
    place: "City dealership",
    type: "Celebration",
    peopleIds: [ME, "p-jamie"],
    photos: [photos.car],
    text: "The keys, that new-car smell, and a milestone we'd been working toward for years.",
    audience: "family",
    selectedIds: [],
    ownerId: ME,
    perspectives: [],
    requests: [],
    createdAt: "2024-04-03T18:00:00Z",
  },
  {
    id: "s-bicycle",
    title: "Grandpa Tom's old bicycle",
    date: "1972-01-01",
    precision: "around",
    place: "The farm",
    type: "Everyday",
    peopleIds: ["p-tom", "p-louise"],
    photos: [],
    text: "",
    voice: { duration: 92, transcript: "Tom built that bicycle himself from parts he found at the market. It was green, and far too big for him, and he rode it to the dance where we first met." },
    audience: "family",
    selectedIds: [],
    ownerId: "p-louise",
    perspectives: [
      { id: "pv-3", personId: ME, text: "I remember it hanging in the garage when I was little. Grandpa would never let anyone throw it away.", createdAt: "2026-01-20T10:00:00Z" },
    ],
    requests: [],
    createdAt: "2026-01-18T10:00:00Z",
  },
];

export const seedSuggestions: Suggestion[] = [
  { id: "g-hills", title: "Weekend in the hills", date: "2026-06-03", dateLabel: "3–7 June 2026", place: "Blue Mountains", count: 42, type: "Trip", photos: [photos.coast, photos.car, photos.hero] },
  { id: "g-beach", title: "Saturday at the beach", date: "2026-10-18", dateLabel: "18 October 2026", place: "Bondi", count: 16, type: "Everyday", photos: [photos.family, photos.coast] },
];

export const SAMPLE_TRANSCRIPT = "I remember the whole family squeezed around the table, everyone talking at once, and the smell of the food from the kitchen.";

// ---------- helpers ----------

export const uid = (prefix = "id") => `${prefix}-${Math.random().toString(36).slice(2, 9)}`;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function formatDate(date: string, precision: DatePrecision = "day") {
  const [y, m, d] = date.split("-").map(Number);
  if (precision === "around") return `Around ${y}`;
  if (precision === "year") return `${y}`;
  if (precision === "month") return `${MONTHS[m - 1]} ${y}`;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function duration(sec: number) {
  return `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`;
}

export function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export function firstName(name: string) {
  return name.split(" ")[0];
}

export function daysUntil(date: Date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((date.getTime() - today.getTime()) / 86400000);
}

/** Next yearly occurrence of a series, based on its stories. */
export function nextOccurrence(stories: Story[]) {
  if (!stories.length) return null;
  const sorted = [...stories].sort((a, b) => a.date.localeCompare(b.date));
  const [firstYear] = sorted[0].date.split("-").map(Number);
  const [, m, d] = sorted[sorted.length - 1].date.split("-").map(Number);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let next = new Date(today.getFullYear(), m - 1, d);
  if (next < today) next = new Date(today.getFullYear() + 1, m - 1, d);
  const latestYear = Number(sorted[sorted.length - 1].date.slice(0, 4));
  if (next.getFullYear() <= latestYear) next = new Date(latestYear + 1, m - 1, d);
  return { date: next, number: next.getFullYear() - firstYear + 1 };
}

export const audienceLabel: Record<Audience, string> = {
  only_me: "Only me",
  family: "Family",
  selected: "Selected people",
};

/** Local yyyy-mm-dd (avoids the UTC shift of toISOString). */
export function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** "Ava's birthday" + 3 -> "Ava's 3rd birthday"; other series get the number appended. */
export function occurrenceTitle(title: string, n: number) {
  return /birthday|anniversary/i.test(title) ? title.replace(/(birthday|anniversary)/i, `${ordinal(n)} $1`) : `${title} (${ordinal(n)})`;
}
