# LifeStories — Product Review and Recommendations

**Status:** For team review
**Date:** 5 December 2026
**Inputs reviewed:** `LifeStories_Project.pdf` (Updated Project Plan), `DataBase.txt` (draft data model), and the Figma Make prototype (`src/App.tsx`)

---

## 1. Summary

LifeStories is meant to be **the future family photo album**: a private space where a family keeps its photos, organised around the events they belong to, each with the story behind it. It is not meant to be a social network.

The project plan (PDF) has strong principles: private by default, AI helps but people write, family perspectives are credited to their authors, and everything can be exported. However, the plan has grown well beyond that core idea. It now includes vehicle registration reminders, savings goals, health guidance, small-business profiles, direct posting to social media, and two sets of subscription plans.

**Recommendation:** keep the principles, narrow the product to **Family + Stories + Album**, and make adding a story as close to effortless as possible. Everything else waits until the core is proven.

---

## 2. Current state of the project

| Item | What it is | Notes |
|---|---|---|
| Project plan (PDF) | Broad product plan: Life Pieces, timeline, "Companions", Story Studio, family, legacy, small business, subscriptions | Good principles; scope is too wide for a first release |
| `DataBase.txt` | Early draft data model: Family → Events → Event Details (Moments), plus optional checklists, locations and expenses | Closer to the core idea; needs more work before development |
| Prototype (`src/App.tsx`) | Clickable mockup of the navigation and UI: landing page, sign-up, 4-step onboarding, Home, Timeline, Studio, Companions and Family views | No backend, saved data or routing; uses placeholder data; built around the PDF's wider scope |

---

## 3. Main finding: the plan has drifted from the core idea

The core idea is a **private family album where each event has a story**. Several areas of the PDF are separate products, each with its own legal, maintenance and cost burden:

| Area in the PDF | Why it is a risk for a first release |
|---|---|
| Vehicle registration Companion and savings goals | Rules, fees and documents differ by country and change over time. Someone has to keep them accurate. |
| First Baby health guidance (immunisation reminders) | Regulated health content; needs authoritative sources for each country and carries liability. |
| Small-business profiles | A different customer, permission model, pricing and set of competitors. |
| Direct posting to TikTok, Instagram, YouTube and others | Each platform has its own API, review process and terms. It also works against the "private" message. |
| Rendered "My Year" videos with music | Expensive to render; music licensing is a legal issue. |

**Keep from the PDF:** private by default, AI helps but people write and approve, perspectives credited to their authors, no popularity metrics, free export and deletion, and the overall lifecycle (Capture → Organise → Create → Share → Preserve).

---

## 4. Feasibility

| Capability | Feasibility | Notes |
|---|---|---|
| Private albums, events, timeline, family roles | **High** | Standard technology. A relational database with per-row access rules fits "who can see this story". |
| Photo and video storage | **Medium** | Video is the largest ongoing cost. Needs thumbnails, compression and storage limits per plan from day one. |
| AI story drafts from photos and notes | **High** | Current AI models do this well and fairly cheaply. Drafts must stay editable and need approval. |
| Voice notes with transcription | **High** | Mature speech-to-text services are available. |
| Suggesting events from the phone's photo library | **High on a phone app, Low on the web** | A phone app can read the photo library (with permission) and group photos by date and place. A website cannot. |
| Importing from Google Photos or iCloud | **Low** | Google now limits third-party apps mainly to a photo picker and to media the app uploaded itself. iCloud Photos has no public web API. Plan for picking photos on the phone, not syncing whole libraries. |
| Auto-generated "My Year" video | **Medium–Low** | Start with a slideshow or storyboard; rendering and music licensing come later. |
| Country-specific Companions (registration, immunisation) | **Low** | Content must be researched and kept current for every region. |
| Legacy handover (access after death) | **Low for now** | Needs legal review. The PDF rightly defers automatic transfer. |
| End-to-end encryption | **Trade-off** | True end-to-end encryption blocks server-side AI, search and thumbnails. Strong encryption on the server is realistic; decide early. |

---

## 5. Key challenges

1. **Competition.** Google Photos and Apple Shared Albums already handle "album". FamilyAlbum and Tinybeans handle private family sharing. Storyworth and Remento handle family stories. **Our difference is events + stories + several family perspectives on the same moment.** Marketing should lead with that, not with storage.
2. **Effort.** People take photos but rarely write captions. If adding a story takes effort, LifeStories becomes another empty album. Making capture effortless is the most important design problem.
3. **Mobile.** Photos live on phones. A website-only product will struggle to get regular use.
4. **Children's data.** Family albums are full of children. Privacy laws for minors (COPPA in the US, GDPR's rules for children in the EU, and local equivalents) apply.
5. **Too many terms.** The PDF uses Life Pieces, Moments, Chapters, Companions, Someday, Story Studio and Legacy. Users will not learn seven concepts.

---

## 6. Recommendations: more useful and easier to use

### 6.1 Make capture almost effortless
- **Suggest events automatically.** Group photos by date and place: *"Looks like a trip to the hills, 3–7 June (42 photos). Make it a story?"* This could be the feature that sells the app.
- **Add from the phone's share menu.** Share photos from any app straight into a story.
- **Tell stories by voice.** Grandparents can record instead of typing; the app transcribes it. These recordings often become the most treasured content.
- **Support approximate dates.** Allow "Summer 1985" or "around 1990" for old photos.

### 6.2 Make it about the family
- **Contribute by link.** A relative can add a photo or memory from a link without creating an account first, which matters for elderly relatives.
- **Ask a relative.** *"Ask Grandma about this photo"* sends her a link; her answer is saved under her name.
- **Several perspectives, credited.** Each family member's memory of an event is kept separately under their name, not merged into one version.
- **Navigate by person.** Tap a person to see their life across all stories. A family tree view comes later.
- **Simple audience per story:** Only me (default) / My family / Selected people.

### 6.3 Use recurring events (from `DataBase.txt`)
- **Link yearly events into a series:** "Ava's Birthday" shown as 1st, 2nd, 3rd… side by side. This makes "the future photo album" visible.
- **"On This Day"** brings back past stories.
- **Reminders, checklists and expenses** become optional extras on a story, not a separate "Companions" product.

### 6.4 Simplify the language

| Term | Meaning | Replaces |
|---|---|---|
| **Family** | The private group that shares stories | Family / Circle |
| **Person** | Anyone in the family, with or without an account (children, grandparents, people who have passed away) | Members |
| **Story** | One event: a birthday, a trip, a wedding | Life Piece / Event |
| **Moment** | One item inside a story: photo, video, note or voice recording | Event Detail / Moment |
| **Chapter** | A group of stories, such as "Ava's first year" | Chapter |

Story Studio, Companions and Someday become **actions on a story** (Create a story draft, Add a reminder, Add a checklist), not separate sections.

### 6.5 Later, not now
Small-business profiles, direct social posting, rendered video, health and legal Companions, and savings and finance features.

### 6.6 Revenue that fits the concept
- **Printed photo books** made from a Chapter (a natural fit for a photo album product).
- **Family plans** priced mainly by storage.
- **Preservation services** such as archive export and long-term storage.

Export, deletion and privacy controls remain free, as the PDF states.

---

## 7. Next steps

1. Agree on what is included and what is not, and on the stages (see `02-scope-tech-stack-and-stages.md`).
2. Finalise the data model. `DataBase.txt` is a starting point, not the final version.
3. Redesign the prototype around one core journey: *create a family → invite relatives → create a story (suggested or manual) → add a story by voice or text → a relative adds their perspective → share privately.*
4. Test that prototype with 5–8 real families before building the backend.
