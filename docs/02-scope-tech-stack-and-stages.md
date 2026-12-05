# LifeStories — Scope, Tech Stack and Stages

**Status:** Proposal for team discussion. Items marked **[Decision]** need team agreement.
**Date:** 5 December 2026
**Builds on:** `01-product-review.md`

---

## 1. Product statement

> **LifeStories is a private family photo album where every event has a story.**
> Families collect photos, videos, notes and voice recordings around the events of their lives, add their own memories of each event, and keep it all safe for the next generation.

### Guiding rules
1. **Simple first.** If a feature needs explanation, it waits.
2. **Private by default.** Every story starts as *Only me*.
3. **Effortless capture.** Adding a story should take under two minutes.
4. **People write; AI helps.** Any AI output is a draft the user edits and approves.
5. **Your data is yours.** Export and deletion are always free and complete.
6. **No popularity metrics.** No follower counts, public profiles or leaderboards.

---

## 2. Scope: what is included and what is not

### 2.1 Included in Stage 1 (MVP: private family album)

| Area | Included | Kept simple by |
|---|---|---|
| **Account** | Sign up and sign in with email (one-time link), Google and Apple | No passwords to start; name and photo only |
| **Family** | Create a family; invite members by link or email | One family per user at first |
| **Roles** | Owner, Member (can add and contribute), Viewer | Three roles only |
| **People** | Add people with or without an account (children, grandparents, people who have passed away); tag people in stories | Name, photo and relationship only |
| **Stories** | Title, date (exact or approximate), place, type (from a short list), cover photo, written story | Short list of types: Birthday, Anniversary, Wedding, New Baby, Graduation, Trip, Celebration, Everyday, Other |
| **Moments** | Photos, short videos, text notes and voice recordings inside a story | Video length and size limited |
| **Recurring stories** | Mark a story as repeating (yearly); see all occurrences side by side | Yearly repeat only |
| **Perspectives** | Each member can add their own memory to a story, credited to them | Story owner can hide a perspective; no editing other people's text |
| **Comments and reactions** | Simple comments; one "heart" reaction | No counts shown publicly |
| **Privacy** | Per-story audience: Only me / Family / Selected people | Only me by default |
| **Browse** | Timeline (by year), album grid, filter by person, type and year | |
| **Search** | Search titles, story text, people and places | Basic text search |
| **Reminders** | Email reminder before recurring dates (birthdays, anniversaries) | Email only in Stage 1 |
| **Export and delete** | Download everything (original files + story text); delete account | Free on all plans |
| **Works on phones** | Web app designed mobile-first; installable on the home screen (PWA) | |

### 2.2 Stage 2 (effortless capture and family voices)

- Native phone app (iOS and Android)
- **Event suggestions** from the phone's photo library (grouped by date and place)
- Add to LifeStories from the phone's **share menu**
- **AI story draft** from photos, notes and voice (editable, needs approval)
- **Voice transcription**
- **Contribute by link** without an account; **Ask a relative** prompts
- **On This Day** reminders
- **Chapters** (groups of stories)
- Private share link for people outside the family (can be revoked, with an expiry)
- Optional **checklist** and **expenses** on a story (from `DataBase.txt`)
- Push notifications

### 2.3 Stage 3 (keepsakes and sustainability)

- **Printed photo books** from a Chapter
- **Year in review** slideshow (not rendered video)
- **Subscriptions** (Free / Family / Family Plus, priced by storage)
- **Family tree** view
- **Belonging to more than one family** (such as your own family and your in-laws')
- **Legacy contacts** (people who get access later; manual process with verification)

### 2.4 Not planned (out of scope)

| Item | Reason |
|---|---|
| Public social network, followers, public profiles | Conflicts with the private family focus |
| Direct posting to social platforms | API and review burden; conflicts with privacy. Download/export only, if anything. |
| Small-business profiles | Different product and customer |
| Country-specific Companions (vehicle registration, immunisation, legal) | Content upkeep for every country and liability |
| Health records, savings, finance, insurance | Regulated; outside the core idea |
| Automatic face recognition | Privacy and children's data risk. Revisit only as opt-in, after launch. |
| AI-generated video, voice cloning | Cost, consent and misuse risks |
| Full Google Photos / iCloud library sync | Not technically available to third parties; use the phone picker instead |
| Automatic legacy transfer after death | Needs legal work; Stage 3 handles this manually |

---

## 3. Data model: first draft

`DataBase.txt` is a starting point. This section restates it in the new terms and lists open questions. **The model must be finalised in Stage 0, before development starts.**

### 3.1 How `DataBase.txt` maps to the new terms

| `DataBase.txt` | New term | Note |
|---|---|---|
| Family / members | **Family**, **Membership**, **Person** | A Person may or may not have a user account |
| Events (with type, recurring, reminder, frequency) | **Series** (recurring) + **Story type** | "Ava's Birthday" is a Series; each year is a Story |
| Event Detail / Moments (date, occurrence, photos, links, location) | **Story** (one occurrence) containing **Moments** (media and notes) | Occurrence number = position in the Series |
| People (main, others), tagging | **StoryPerson** (person + role: main / also there) | |
| Event Locations | **Place** | Reusable places ("Grandma's house") |
| Event Check List | **ChecklistItem** | Stage 2 |
| Event Expenses (budget, expenses) | **Expense** | Stage 2 |

### 3.2 Proposed entities (Stage 1)

```
User            account; signs in
Family          the private group
Membership      User ↔ Family, with role (owner | member | viewer)
Invitation      pending invite to a Family (link or email, expiry)
Person          someone in the family; optional link to a User;
                name, photo, relationship, birth date (optional), living/deceased
Series          a recurring story ("Ava's Birthday"), repeat rule = yearly
Story           an event: title, date (exact or approximate), place, type,
                cover, story text, audience, owner (User), optional Series
StoryPerson     Person tagged in a Story, role (main | also there)
Moment          item in a Story: photo | video | note | voice; file, caption,
                taken_at, uploaded_by
Perspective     a member's own memory of a Story, credited to them; hidden flag
Comment         short comment on a Story or Moment
Place           named place with optional map coordinates
StoryAudience   for "Selected people" stories: which members can see it
Reminder        date-based reminder for a Series or Story
```

### 3.3 Open questions for the data model

1. **Ownership:** if a member leaves the family, what happens to the stories and photos they added? (Suggestion: they stay in the family, and the member can export a copy of their own content.)
2. **More than one family:** a married couple belongs to two extended families. Stage 1 keeps one family per user, but the model should allow more later.
3. **Children:** do children get accounts (with a guardian), or exist only as a Person? (Suggestion: Person only in Stage 1.)
4. **Approximate dates:** how they are stored (date + precision: day / month / year / decade).
5. **Deleting:** a "recently deleted" period (for example 30 days) before permanent removal?
6. **Original files:** always keep the original upload, plus generated thumbnails and web-sized copies.

---

## 4. Tech stack (proposal)

Chosen for a small team: one language (TypeScript) everywhere, managed services rather than servers to run, and building on the existing prototype.

| Layer | Proposal | Why |
|---|---|---|
| **Web app** | React 19 + Vite + TypeScript + Tailwind (already in the prototype), plus React Router and TanStack Query | Reuses the prototype; well known |
| **Phone app (Stage 2)** | Expo (React Native) + TypeScript | Same language; access to photo library, share menu and push notifications |
| **Backend** | Supabase: Postgres database, sign-in, file storage, row-level security, serverless functions | Relational data suits families and people. Row-level security enforces "who can see this story" in the database itself. Little backend code to maintain. |
| **Media storage** | Supabase Storage at first; move to Cloudflare R2 when it grows | R2 has no download (egress) fees, which matters for a photo product |
| **Images** | Thumbnails and web-sized copies generated on upload; keep originals | Fast album pages; preserves quality |
| **Video** | Stage 1: short clips stored as uploaded, with limits. Stage 2: video processing service (for example Mux or Cloudflare Stream) | Controls cost early |
| **Email** | Transactional email service (for example Resend or Postmark) | Invites, sign-in links, reminders |
| **AI (Stage 2)** | Hosted AI model API for story drafts; speech-to-text service for voice | Choose the provider in Stage 2 by quality, cost, data-region and a "no training on customer data" commitment |
| **Hosting (web)** | Vercel, Netlify or Cloudflare Pages | Simple deploys from GitHub |
| **Errors and analytics** | Sentry for errors; privacy-friendly analytics (for example PostHog or Plausible) with no advertising trackers | Fits the privacy promise |
| **Payments (Stage 3)** | Stripe, or a merchant-of-record service (Paddle / Lemon Squeezy) where Stripe is unavailable | **[Decision]** depends on the company's country |
| **Quality** | Vitest (unit tests), Playwright (end-to-end), GitHub Actions (CI) | `.github/` already exists |

### Stack decisions needed
- **[Decision] Web first or phone first?** Proposal: **web first (mobile-friendly, installable)** for Stage 1, because the prototype already exists and it is faster to test with families. Trade-off: event suggestions and the share menu need the phone app (Stage 2). If the team prefers phone first, Expo can also produce the web version from one codebase.
- **[Decision] Data region:** where family data is stored (affects privacy law and speed). Choose the region closest to the first users.
- **[Decision] Team skills:** confirm the team is comfortable with TypeScript/React. If not, revisit before Stage 1.
- **[Decision] Encryption:** strong encryption on the server (proposed) vs end-to-end encryption (blocks AI, search and thumbnails).

---

## 5. Stages

Durations assume a small team (1–2 developers plus design support) and are rough estimates to plan with, not commitments.

### Stage 0: Finalise and validate (about 3–5 weeks)
- Agree on this document's scope and decisions.
- Finalise the data model (Section 3) and access rules.
- Redesign the prototype around the core journey: *create a family → invite relatives → create a story → add photos plus a voice or text story → a relative adds their perspective → share with the family*.
- Remove or hide the prototype's Companions and Studio sections; apply the new terms.
- Test the clickable prototype with 5–8 real families.
- Draft a privacy policy and terms (including children's data).

**Exit criteria:** data model signed off; most test families complete the core journey without help.

### Stage 1: MVP, private family album (about 10–14 weeks)
- Set up Supabase, sign-in, the database schema and access rules.
- Families, invitations, roles and people.
- Stories, moments (photo, video, note, voice), recurring series and perspectives.
- Timeline, album, filters and search.
- Email reminders; export and account deletion.
- Mobile-first, installable web app.
- Closed beta with 10–20 families.

**Exit criteria (to agree):**
- Most beta families add at least 3 stories in their first week.
- At least one relative accepts an invite and contributes in most families.
- Families come back monthly without being prompted.
- No privacy incidents.

### Stage 2: Effortless capture and family voices (about 12–16 weeks)
- Expo phone app (iOS and Android) using the same backend.
- Event suggestions from the photo library; share menu; push notifications.
- AI story drafts and voice transcription.
- Contribute by link and Ask a relative; On This Day; Chapters.
- External private share links; optional checklists and expenses.

**Exit criteria:** time to the first story under 2 minutes; contributions from relatives growing; AI drafts mostly kept with light edits.

### Stage 3: Keepsakes and sustainability
- Subscriptions; printed photo books; year in review slideshow.
- Family tree; belonging to more than one family; legacy contacts.

**Exit criteria:** willingness to pay demonstrated; storage cost per family within plan margins.

---

## 6. Risks and how we handle them

| Risk | Mitigation |
|---|---|
| Families sign up but don't add stories | Make capture effortless; suggested events; voice stories; prompts |
| Storage costs grow with video | Limits per plan; compression; R2 storage; pricing by storage |
| Privacy mistake exposes a story | Access rules enforced in the database (row-level security), automated tests for access rules, Only me default |
| Children's data regulations | Children exist only as a Person (no accounts) in Stage 1; legal review before launch |
| Scope creep back into Companions and business | This document's "Not planned" list; changes need team agreement |

---

## 7. Decisions to make at the next team meeting

1. Approve the Stage 1 included list (Section 2.1) and the "Not planned" list (Section 2.4).
2. Web first or phone first.
3. Data storage region and company country (affects payments and privacy law).
4. Answers to the data model questions (Section 3.3).
5. Who runs the family tests in Stage 0, and how they recruit the families.
