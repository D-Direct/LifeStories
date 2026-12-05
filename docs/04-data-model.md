# LifeStories — Data Model Review and Proposal

**Status:** Draft for team review
**Date:** 5 December 2026
**Builds on:** `DataBase.txt` (first draft), `02-scope-tech-stack-and-stages.md` (scope), and the core journey: *create a family → invite relatives → create a story → add a story by voice or text → a relative adds their perspective → share privately.*

This document reviews `DataBase.txt`, lists the changes needed, and proposes the Stage 1 data model. It is written for a relational database (PostgreSQL / Supabase), but the design itself does not depend on Supabase.

---

## 1. Review of `DataBase.txt`

### 1.1 What is good and should be kept
- **Family as the top-level container.** Everything belongs to a family.
- **Recurring events with occurrences** ("Occurrence 1, 2, 3"). This is one of the product's best ideas (Ava's 1st, 2nd and 3rd birthday side by side).
- **People on an event, with main and other people.**
- **Predefined event types** (Birthdays, Weddings, New Baby and so on).
- **Reminders on recurring events.**
- **Checklists and expenses kept optional.** They move to Stage 2.
- **Locations** as their own idea, not only free text.

### 1.2 What needs to change

| # | In `DataBase.txt` | Problem | Change |
|---|---|---|---|
| 1 | Family → members | No difference between a **login account** and a **person in the family**. Children, grandparents without email, and people who have passed away still need to be tagged. | Split into **User** (account), **Person** (someone in the family) and **Membership** (a User's role in a Family). |
| 2 | "Contribute/Post?" | No permissions model. | **Membership.role**: owner, member (can add and contribute) or viewer. |
| 3 | Event (description, type, recurring, reminder, frequency) | One "Event" mixes three things: the **type** (Birthday), the **repeating series** ("Ava's birthday") and the **single occurrence** (Ava's 2nd birthday). | **StoryType** (fixed list), **Series** (the repeating thing) and **Story** (one occurrence). |
| 4 | Event Detail (Moments) with Event Code and Occurrence number | Codes and stored occurrence numbers break when a story is added, moved or deleted. | Use generated IDs. **Work out the occurrence number from the date order** inside a Series rather than storing it. |
| 5 | Date/Time | No way to record "Summer 1985" or "around 1990" for old photos. | **date** + **date_precision** (day / month / year / around). |
| 6 | Photos, Links, Locations in one place | Different things with different data. Media needs file details (size, type, thumbnails, date taken). | **Moment** (photo / video / note / voice) with a related **MediaFile**. Links come later. |
| 7 | Event Locations | Free text only; repeated places ("Grandma's house") get typed again and again. | **Place** table, reusable within the family, with optional map coordinates. |
| 8 | (missing) | No way to store **several family perspectives** on the same event. This is the main differentiator. | **Perspective**: one member's memory of a story, credited to them. |
| 9 | (missing) | No way to **ask a relative** who has no account. | **ContributionRequest** with a private link (token) and an expiry. |
| 10 | (missing) | No invitations. | **Invitation** with email, role and expiry. |
| 11 | (missing) | No privacy per story. | **Story.audience** (only_me / family / selected) + **StoryAudience** for selected people. |
| 12 | Remind Me? (on schedule) | Reminders stored per event duplicate the recurring rule. | Reminders come from the **Series** (`remind_days_before`). A **Notification** log records what was sent. |
| 13 | Event Check List, Event Expenses | Not needed for the core journey. | Keep the design (Section 5), build in Stage 2. |
| 14 | (missing) | No record of who created or changed what, and no safe delete. | `created_by`, `created_at`, `updated_at` on every table; **soft delete** (`deleted_at`) with a 30-day recovery period. |

### 1.3 Terms used in this document

| Term | Meaning | `DataBase.txt` equivalent |
|---|---|---|
| Family | The private group | Family |
| User | Someone who can sign in | (members) |
| Person | Someone in the family, with or without an account | (members) |
| Series | Something that repeats, such as "Ava's birthday" | Event (recurring) |
| Story | One event: "Ava's 2nd birthday" | Event Detail (one occurrence) |
| Moment | One item in a story: photo, video, note or voice | Photos in Event Detail |
| Perspective | One person's own memory of a story | (new) |

---

## 2. Overview diagram (Stage 1)

```mermaid
erDiagram
    USER ||--o{ MEMBERSHIP : has
    FAMILY ||--o{ MEMBERSHIP : has
    FAMILY ||--o{ PERSON : includes
    USER |o--o| PERSON : "is (optional)"
    FAMILY ||--o{ INVITATION : sends
    FAMILY ||--o{ SERIES : has
    FAMILY ||--o{ PLACE : has
    FAMILY ||--o{ STORY : has
    SERIES |o--o{ STORY : groups
    PLACE |o--o{ STORY : "happened at"
    STORY ||--o{ STORY_PERSON : tags
    PERSON ||--o{ STORY_PERSON : "tagged in"
    STORY ||--o{ MOMENT : contains
    MOMENT |o--o| MEDIA_FILE : uses
    STORY ||--o{ PERSPECTIVE : has
    PERSON ||--o{ PERSPECTIVE : writes
    STORY ||--o{ CONTRIBUTION_REQUEST : asks
    STORY ||--o{ STORY_AUDIENCE : "visible to"
    STORY ||--o{ COMMENT : has
```

---

## 3. Stage 1 tables

Conventions for every table: `id` (UUID), `created_at`, `updated_at`, `created_by` (user id) and, where data can be deleted, `deleted_at`. These are not repeated below.

### 3.1 Accounts and family

**user_profile** — extra details for a signed-in account (sign-in itself is handled by the auth service)

| Column | Type | Notes |
|---|---|---|
| id | uuid | Same id as the auth account |
| display_name | text | |
| email | text | From sign-in |
| avatar_file_id | uuid → media_file | Optional |
| locale, timezone | text | For dates and reminders |
| notify_email | boolean | Default true |

**family**

| Column | Type | Notes |
|---|---|---|
| name | text | "The Morgan Family" |
| cover_file_id | uuid → media_file | Optional |
| storage_used_bytes | bigint | Kept up to date for plan limits |
| plan | text | free / family (Stage 3) |

**membership** — a user's place in a family

| Column | Type | Notes |
|---|---|---|
| family_id | uuid → family | |
| user_id | uuid → user_profile | |
| person_id | uuid → person | The Person record for this user |
| role | enum: owner, member, viewer | Exactly one owner per family |
| status | enum: active, left, removed | |
| unique | (family_id, user_id) | |

**person** — anyone in the family, with or without an account

| Column | Type | Notes |
|---|---|---|
| family_id | uuid → family | |
| user_id | uuid → user_profile, nullable | Set when the person has an account |
| full_name | text | |
| short_name | text | "Grandma Louise" (optional) |
| relationship | text | Relative to the family owner, free text ("Grandma", "Daughter") |
| birth_date, birth_date_precision | date, enum | Optional |
| is_minor | boolean | Children: no account in Stage 1 |
| passed_away | boolean | Shown "in memory"; never invited or reminded |
| avatar_file_id | uuid → media_file | Optional |

**invitation**

| Column | Type | Notes |
|---|---|---|
| family_id | uuid → family | |
| person_id | uuid → person, nullable | If inviting an existing person |
| email | text | Or blank for a shareable link |
| role | enum: member, viewer | |
| token_hash | text | Only a hash of the link token is stored |
| expires_at | timestamptz | Default 14 days |
| status | enum: pending, accepted, revoked, expired | |

### 3.2 Stories

**series** — something that repeats

| Column | Type | Notes |
|---|---|---|
| family_id | uuid → family | |
| title | text | "Ava's birthday" |
| story_type | enum (see story) | |
| main_person_id | uuid → person, nullable | Whose birthday or anniversary it is |
| repeat_rule | enum: yearly | Yearly only in Stage 1 |
| anchor_date | date | Month and day used to calculate the next date |
| remind_days_before | int, nullable | For example 14; null = no reminder |

**place**

| Column | Type | Notes |
|---|---|---|
| family_id | uuid → family | |
| name | text | "Grandma's house", "Blue Mountains" |
| latitude, longitude | numeric, nullable | Optional, from a map search or photo location |

**story** — one event

| Column | Type | Notes |
|---|---|---|
| family_id | uuid → family | |
| owner_user_id | uuid → user_profile | Who created it; controls audience |
| series_id | uuid → series, nullable | Set for recurring stories |
| title | text | |
| story_type | enum: birthday, anniversary, wedding, new_baby, graduation, trip, celebration, everyday, other | Short fixed list |
| date | date | For "around 1972", store 1972-01-01 |
| date_precision | enum: day, month, year, around | Controls how the date is shown |
| end_date | date, nullable | For trips and multi-day events |
| place_id | uuid → place, nullable | |
| body_text | text, nullable | The written story |
| body_voice_moment_id | uuid → moment, nullable | The story told by voice |
| cover_moment_id | uuid → moment, nullable | |
| audience | enum: only_me, family, selected | **Default only_me** |
| source | enum: manual, suggestion | For measuring the suggestion feature |

**story_person** — who was there

| Column | Type | Notes |
|---|---|---|
| story_id | uuid → story | |
| person_id | uuid → person | |
| role | enum: main, also_there | |

**story_audience** — used only when `story.audience = selected`

| Column | Type | Notes |
|---|---|---|
| story_id | uuid → story | |
| user_id | uuid → user_profile | Members who can see the story |

**moment** — one item inside a story

| Column | Type | Notes |
|---|---|---|
| story_id | uuid → story | |
| kind | enum: photo, video, note, voice | |
| media_file_id | uuid → media_file, nullable | Required for photo, video and voice |
| text | text, nullable | Note text, caption or voice transcript |
| taken_at | timestamptz, nullable | From the photo's details if available |
| sort_order | int | Order in the story |
| added_by_person_id | uuid → person | Credit for who added it |

**media_file** — a stored file

| Column | Type | Notes |
|---|---|---|
| family_id | uuid → family | Used for storage limits and access |
| storage_path | text | Path in file storage (originals kept) |
| mime_type, size_bytes | text, bigint | |
| width, height, duration_seconds | int, nullable | |
| variants | jsonb | Paths to thumbnail and web-sized copies |
| checksum | text | Detects duplicate uploads |
| latitude, longitude | numeric, nullable | Only if the user agrees to keep photo location |

### 3.3 Family voices

**perspective** — one person's own memory of a story

| Column | Type | Notes |
|---|---|---|
| story_id | uuid → story | |
| author_person_id | uuid → person | Always credited |
| author_user_id | uuid, nullable | Null if added through a link without an account |
| text | text, nullable | |
| voice_moment_id | uuid → moment, nullable | Voice version |
| request_id | uuid → contribution_request, nullable | If it answered a request |
| hidden_by_owner | boolean | The story owner can hide a perspective, but cannot edit it |

**contribution_request** — "Ask a relative"

| Column | Type | Notes |
|---|---|---|
| story_id | uuid → story | |
| person_id | uuid → person | Who is being asked |
| sent_to_email | text, nullable | |
| question | text | "What do you remember about this day?" |
| token_hash | text | The private link; only a hash is stored |
| expires_at | timestamptz | Default 30 days |
| status | enum: waiting, answered, expired, revoked | |

**comment**

| Column | Type | Notes |
|---|---|---|
| story_id | uuid → story | |
| moment_id | uuid → moment, nullable | Comment on a single photo |
| author_person_id | uuid → person | |
| text | text | |

**reaction** — one "heart" per person per story (no public counts)

| Column | Type | Notes |
|---|---|---|
| story_id, person_id | uuid | Unique together |

### 3.4 Notifications

**notification** — a record of what was sent (reminders, invitations, requests, new memories)

| Column | Type | Notes |
|---|---|---|
| user_id or email | uuid / text | Recipient |
| kind | enum: reminder, invitation, request, new_perspective, new_story | |
| story_id, series_id | uuid, nullable | |
| channel | enum: email, push | Email only in Stage 1 |
| sent_at | timestamptz | Prevents sending the same thing twice |

---

## 4. Who can see and do what (access rules)

These rules are enforced **inside the database** (row-level security), not only in the app, so a bug in the app cannot expose a private story.

| Action | Owner | Member | Viewer | Relative with a request link (no account) |
|---|---|---|---|---|
| See a story with audience **only_me** | Only if they created it | Only if they created it | No | No |
| See a story with audience **family** | Yes | Yes | Yes | Only the story they were asked about, and only while the link is valid |
| See a story with audience **selected** | If they created it or are selected | Same | Same | Same as above |
| Create stories | Yes | Yes | No | No |
| Edit or delete a story | Their own | Their own | No | No |
| Change a story's audience | Their own | Their own | No | No |
| Add a perspective | Yes, on stories they can see | Yes, on stories they can see | Yes, on stories they can see | Yes, one, through the link |
| Hide a perspective | On stories they created | On stories they created | No | No |
| Ask a relative | On stories they can see | On stories they can see | No | No |
| Invite people, change roles | Yes | No | No | No |
| Add people (without account) | Yes | Yes | No | No |
| Export | All family stories they can see, plus everything they created | Same | Same | No |

**Additional rules**
- Every new story starts as **only_me**.
- A viewer can still add their own memory (perspective). This is what makes them part of the family album.
- Request and invitation links are single-purpose, expire, can be revoked, and only a hash of the token is stored.
- People marked as **minor** or **passed away** can be tagged but never receive emails.

---

## 5. Later tables (Stage 2 and 3, design only)

| Table | Stage | Purpose |
|---|---|---|
| chapter, chapter_story | 2 | Group stories ("Ava's first year") |
| share_link | 2 | Private link for people outside the family (expiry, revocable, view count) |
| checklist_item | 2 | Optional checklist on a story or series (from `DataBase.txt`) |
| expense | 2 | Optional budget and expenses on a story (from `DataBase.txt`): amount, currency, note, paid_by |
| story_draft | 2 | AI-generated draft, kept separate from the approved text, with the moments it was based on |
| dismissed_suggestion | 2 | Event suggestions the user said "not now" to (suggestions themselves are worked out on the phone) |
| subscription | 3 | Plan, storage limit, billing status |
| print_order | 3 | Photo book orders |
| legacy_contact | 3 | People who get access later, after verification |
| membership in more than one family | 3 | Already allowed by the membership table; Stage 1 limits it to one in the app |

---

## 6. Decisions proposed (please confirm)

| Question (from `02-scope…` Section 3.3) | Proposed answer |
|---|---|
| A member leaves the family: what happens to their stories? | Stories and photos **stay with the family**. The leaving member can export a copy of everything they added first. |
| Can a person belong to more than one family? | **Yes in the data model, no in the Stage 1 app.** Avoids a migration later. |
| Do children get accounts? | **No in Stage 1.** Children are a Person with `is_minor = true`. |
| How are approximate dates stored? | `date` + `date_precision` (day / month / year / around). |
| How is deleting handled? | Soft delete with **30 days** in "Recently deleted", then permanent removal (files included). |
| Are original files kept? | **Yes, always.** Thumbnails and web-sized copies are added alongside. |
| Who owns a perspective? | Its author. The story owner can hide it but not change it. The author can edit or delete it. |
| Are occurrence numbers stored? | **No.** Calculated from the date order inside the series ("1st", "2nd"…). |

## 7. Open questions

1. **Relationships:** free text ("Grandma") for Stage 1, or proper relationship links (parent/child/partner) to support a family tree in Stage 3? *Proposal: free text now, structured links in Stage 3.*
2. **Photo location data:** keep the GPS location from photos (useful for maps and suggestions) or remove it by default for privacy? *Proposal: remove by default, with an option to keep it.*
3. **Storage limit for the Free plan:** needed to estimate costs (see `03-product-viability-review.md`).
4. **Video limits in Stage 1:** for example a maximum of 60 seconds or 200 MB per clip.

---

## 8. How the prototype reflects this model

The redesigned prototype (`src/`) uses the same concepts with placeholder data held in the browser: families, people (with and without accounts, including a child and a grandparent who has passed away), stories with approximate dates, a recurring series (Ava's birthday), moments, perspectives credited to their authors, "Ask a relative" requests with a link, and audience per story. The types are in `src/data.ts`.
