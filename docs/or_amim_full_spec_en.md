# Or Amim — Introduction, Game World & Full Technical Specification

**Updated Edition · December 2026**  
*An experiential, multicultural, and multilingual learning environment combining inquiry, design, privacy-safe analytics, and international content governance.*

| Field | Details |
| :--- | :--- |
| **Creators** | Zohar Rabinovich & Paz Rosen |
| **Course** | Technologies and Artificial Intelligence in Teaching, Learning, and Assessment |
| **Program** | M.Ed. in Learning Technologies and Innovation |
| **Institution** | Gordon Academic College of Education, Haifa, Israel |
| **Repository** | `https://github.com/zoharrb-ci/Or_Amim` |

---

## 1. Introduction: Essence of the Game & Spatial Axis

**Or Amim** is a multicultural, multi-age, and multilingual inquiry game. The 3D space is organized around an open, egalitarian central axis where four primary sites face inward toward a shared center.

- **Hall of Communities (Center):** An open domed structure hosting an equal circle of **7 communities** (Judaism, Islam, Christianity, Druze, Bedouins, Circassians, and Bahá'ís) around the center stone **Fabric of Light**. It integrates **21 symbol quests** (3 per community), a historical timeline scroll of **10 communities and streams**, and the **Gate of Unity and Completion** that opens after milestones are gathered.
- **Four Primary Sites (Around the Hall):**
  - **North — The Temple (Mount Moriah):** Key of *"Stone of Unity."*
  - **West — Dome of the Rock:** Key of *"Dome of Light."*
  - **East — Church of the Holy Sepulchre:** Key of *"Candle of Hope."*
  - **South — Maqam Nabi Shu'ayb:** Key of *"Stone of the Covenant"* (public, respectful content only; `RespectCheck` and ethical boundary tags enforced).
  - Each site includes **3 sub-stations** (Source, Symbol, Unity), a hospitality table, a representative melody, and rules of respect.
- **Four Virtue Stations:** Slowing & Inner Quiet, Diversity, Balance, and Peace — completing each station lights a permanent ring of light inside the dome of the Hall.
- **Characters in the Space:** The Prophet Guide in a white robe (accompanying and guiding movement across the space), **10** 3D temple figures, and **30** figures from the communities and traditions (**40 characters total**). Name tags appear only on proximity or hover to preserve a calm, uncluttered environment.

---

## 2. Gameplay Flow, Three-Tier Complexity & Reading Support

- **Onboarding Sequence:** Title screen with the three symbols and language selection → Short story screen with complexity-tier and character selection → Aerial opening tour above the compound → Free entry into the space.
- **Three-Tier Complexity Model (with backward compatibility):**
  - **`under_9` (Under 9 — Visual & Short):** Short sentences, **Hebrew niqqud enabled by default**, focus on a single symbol and one short embodied/somatic action.
  - **`9_14` (Ages 9–14 — Context & Choice):** Graduated historical-cultural context, a choice question, or a bridge between communities.
  - **`14_plus` (Ages 14+ — Ethics & Synthesis):** Ethical analysis, privacy/secrecy boundaries (e.g., Druze community public-only knowledge), perspective comparison, and synthesis.
  - Legacy `AgeTier` values (`junior` → `under_9`, `explorer` → `14_plus`) map seamlessly via `normalizeComplexityBand()`, `complexityBandToLegacyTier()`, and `resolveTieredContent()` for full compatibility with existing content matrices, telemetry, and Firestore schemas.
- **Structured Card Tree (3 Collapsible Stages):** Every card (character, symbol, source, dialogue, mission) breaks into three expandable chronological/logical accordion nodes (`StructuredCardTree`):
  1. **Visual Core Summary** (up to ~2 lines)
  2. **Timeline & Community Context** (explicitly tagged **Public Knowledge** or **Ethical Boundary (Public Only)**)
  3. **Focused Mission** tailored to the active complexity band (with optional embodied cue; no forced completion of every branch)
  - Includes **Collapse All** and **Open Next Step** controls to prevent walls of text.
- **Reading Focus Mode & Guided "Next" Flow:**
  - The active frame where reading or answering is required is highlighted with a bold accent border, soft ring glow, elevated surface contrast, and an inline badge (*"Read / answer here"* or *"Answer here"*).
  - Non-active surrounding text is gently dimmed and blurred while reading (`opacity-45 blur-[1.75px]`, clearing on hover or click) — with a one-click toolbar toggle (**Reading focus on / Show all sharp**).
  - Every active stage ends with a clear prompt and **Next** button advancing smoothly through Steps `1 → 2 → 3 → Answer / Confirm`.
- **Visual Mission Position Indicator:** A compact numbered breadcrumb/stepper (`[Space / Community] › [Branch] › [Step X/3]`) with a self-paced completion counter and free jumping (no locking or penalties). Displayed in `TopBar` / `BottomDock` (`pill` variant) and in `StationModal`, `HallOfCommunitiesModal`, and `IntegrationGateModal` (`bar` variant); `RiddlesMapModal` and `PrintableJournal` record the selected complexity band and last tree position.
- **Student–Teacher Language Separation:** All cards, prompts, and the student guide use direct, warm, accessible student language without pedagogical notes; pedagogical rationale and answer keys remain dedicated to the teacher guide.
- **Voice Narration:** Optional Hebrew niqqud and voice narration at 3 speeds (slow / normal / fast).
- **Persistent Navigation Bars:**
  - **Fixed Top Bar:** The 4 Unity Keys, access to the Completion Gate, dynamic language selector, 3-tier complexity selector, compact mission position pill, camera-view toggle (third-person, first-person, overhead), Guide, and Home buttons.
  - **Collapsible Bottom Bar:** Lighting controls (daylight, sunset, night, dawn) and audio, quick navigation to the Hall of Communities, Unified Content Hub, Personal Journal, Anonymous Insights Board, and Back Office.

---

## 3. Unified Content Hub & Data Matrix

A single central window consolidates all game materials under a triple-filter engine linking every item to a community/tradition, a shared value / universal idea (**7 values**), and a spatial location (**8 sites and zones**):

1. **Sources & Glossary:** Information cards, zoomable imagery, structured card trees, and tiered explanations.
2. **Characters:** Character cards with era, story, melody, discussion prompt, and direct jump to the 3D character.
3. **Dialogue Cards:** Short story, quote, and open question for classroom or personal reflection.
4. **Map & Quests:** Fixed spatial map (North/South/East/West/Center), active quest list, and last tree position indicator.
5. **Breath & Attunement:** 8 short somatic exercises (3 no-penalty choice steps) and 4 extended inquiry quests.
6. **Overview (Content Matrix):** Expandable, filterable, and exportable master table.

---

## 4. Technical Architecture, Back Office & Auth Resilience

```text
Browser (React 19 + TypeScript + Vite + Three.js)
├── Learners App (3D World · Structured Card Trees · Reading Focus · Unified Hub · Timeline)
│     ├── Live Content Overlay Merge ← /backofficeLanguages & /publishedContent
│     └── Privacy-Safe Traffic Tracker → /trafficSessions (zero IP, no fingerprinting)
└── Back Office (#backoffice)
      ├── Layer 1: Firebase Auth (Google Sign-In Popup) + Authorized Domain Fix Guide
      ├── Layer 2 (Full-Stack Server): 6-Digit Email OTP (/api/backoffice/otp/* · Resend/SMTP)
      ├── Layer 2 (Static GitHub Pages *.github.io): Verified Google + Firestore RBAC entry
      └── RBAC Workspace: Content Library · Diff/Review Queue · Editors · Languages · Traffic Monitor

Express Full-Stack Server (server.ts)
└── /api/backoffice/otp/{request,verify,status,logout}  (in-memory session tokens, TTL, cooldown)

GitHub Actions Historical Archiving (.github/workflows/traffic-snapshot.yml)
└── Daily export via TRAFFIC_GITHUB_TOKEN (read-only) → docs/traffic/{views,clones,actions_runs}.csv

Firebase Cloud (Project: forward-wall-sxq1s)
└── Cloud Firestore (ai-studio-remix-8959fc45-a944-4759-aefb-c3500dc2dbd2) + Hardened Security Rules
```

### Back Office Sign-In & Security Flow

- **3-Step Built-In Sign-In Guide** (`BackOfficeAuthGate.tsx`):
  1. Sign in with an authorized Google (Gmail) account (no separate password).
  2. Complete verification: on the full-stack server via a single-use **6-digit email OTP** (5-minute TTL, cooldown & attempt lockout, Resend via `RESEND_API_KEY` or SMTP, preview fallback in dev); on static hosting (`*.github.io`) where no Node OTP backend runs, click **Enter Back Office** directly after verified Google Sign-In and Firestore RBAC verification.
  3. New collaborators without an invite can submit a self-service access request specifying languages and content types for `super_admin` approval.
- **Localized Auth Error Handling & `auth/unauthorized-domain` Helper:** Translates Firebase Auth errors (`auth/unauthorized-domain`, `auth/popup-blocked`, `auth/popup-closed-by-user`, `auth/network-request-failed`) into Hebrew, Arabic, and English. On `auth/unauthorized-domain`, an interactive card opens automatically displaying the exact current hostname, a **Copy** button, and a direct link to Firebase Authentication Settings.
- **Editor & Language Governance:** Combined pre-invites and self-service join requests, `editor` / `reviewer` / `super_admin` roles, dynamic languages with fallback, 256px sidebar workspace, `email_verified` + Google provider enforcement, schema validation, `request.time`, PII isolation, bounded `limit()` queries, and explicit saves with no per-keystroke writes.

---

## 5. Firestore Data Model (11 Collections)

| Collection | Role & Core Data | Read | Write |
| :--- | :--- | :--- | :--- |
| `editors/{uid}` | Editor profile, role, status, allowed languages (≤20) & types (≤6). | Owner or `super_admin` | `super_admin` / atomic claim |
| `editorInvites/{emailKey}` | Pre-invite by normalized Gmail, permissions, `invited`/`claimed`/`revoked`. | `super_admin` / invitee | `super_admin` (claimed lock) |
| `editorRequests/{uid}` | Self-service join request (name, verified email, languages, note, status). | Requester or `super_admin` | Created by user; decided by admin |
| `backofficeLanguages/{code}` | ISO code, native/English names, direction (`rtl`/`ltr`), fallback & flags. | All users | `super_admin` only |
| `publishedContent/{itemId}` | Live content override/custom item, mapping, translations, version counter. | All users | `super_admin` / authorized reviewer |
| `contentDrafts/{draftId}` | Single-language drafts (`draft`/`pending_review`/`approved`/`rejected`). | Author, admin, reviewer | Authorized editor; decided by admin/reviewer |
| `trafficSessions/{sessionId}` | **New:** Zero-PII session log (`visitorId` daily UTC, `hostKind`, `activeSeconds` ≤14400, 16 sections, `isAutomated`). | `super_admin` only | Bounded public create/update (no IP/PII); delete `super_admin` |
| `users/{userId}` | Personal progress, avatar, lighting, completed stations/riddles. | Owner / admin | Owner |
| `users/{userId}/reflections/{id}` | Learner reflection entries (kept local-only by default unless approved for pilot). | Owner / admin | Owner |
| `submissions/{userId}` | Compact summary document for lecturer dashboard. | Owner / admin | Owner |
| `admins/{userId}` | Admin role marker document. | Owner / admin | Read-only from client |

---

## 6. Privacy-Safe Traffic Monitoring & GitHub Archiving

Designed to comply with **school and Ministry of Education privacy expectations**:

- **Zero Personal Data in Analytics:** No IP address logging, no browser/device fingerprinting (`userAgent` or screen dimensions omitted), and **no student reflection text** stored in cloud databases by default.
- **Anonymous Daily Rotation:** Random `visitorId` rotates every UTC day (prevents cross-day tracking); `sessionId` is fresh and ephemeral per browser tab.
- **Browser & Bot Hygiene:** Honors `navigator.doNotTrack`; flags automated/CI sessions via `navigator.webdriver === true` (`isAutomated`) so automated checks are never mixed with student traffic. Manager Back Office views pause tracking.
- **Back Office → Traffic Monitor:** Filters by date window (`7d` / `14d` / `30d` / `all`), deployment channel (`github_pages`, `preview`, `dev`, `other`), and bot exclusion; displays KPI totals, daily trend chart, per-section active duration across 16 allowlisted sections, CSV snapshot loader, and per-session delete.
- **GitHub Repository Historical Export:** Because GitHub's Traffic tab only retains a rolling **14-day window**, `.github/workflows/traffic-snapshot.yml` and `scripts/export-github-traffic.mjs` archive daily deduplicated CSV files into `docs/traffic/`:
  - `github_views.csv` — daily repository/page views & uniques
  - `github_clones.csv` — daily clones & uniques
  - `github_actions_runs.csv` — Actions & Pages deployment runs (distinguishing CI builds from learners)
  - Requires a fine-grained read-only repository secret named `TRAFFIC_GITHUB_TOKEN` (Administration, Actions, and Metadata read-only on `zoharrb-ci/Or_Amim`).

---

## 7. LearnLM Guidelines & Dynamic Pedagogical Repository (v2.0)

Alongside the 11 existing Firestore collections (preserved with zero breaking changes), **4 parallel collections** (`editorialRecommendations`, `repositoryMetadata`, `knowledgeEdges`, `repositoryQueryRules`) and two roles (`peer`, `domain_manager`) extend the Back Office with L1–L4 layer mapping, L2/L3 somatic-emotional safety verification gates, `reviewDueAt` tracking, DOI/URL evidence filters, and JSON v2.0 dry-run import/export.

**Guidelines for using LearnLM (as needed) across three domains:**
- **General Learning Skill in the App:** Apply active learning, step-by-step scaffolding (`StructuredCardTree`), age-aware cognitive-load management (`under_9` / `9_14` / `14_plus`), curiosity, and non-punitive reflection prompts.
- **Content Processing & Editorial Workflows:** Any copy, translation, alias suggestion, or knowledge-edge proposal drafted with LearnLM enters strictly as an **`ai_draft` or recommendation** for human peer review and domain-manager verification (with `RespectCheck`, `evidenceBasis`, and L2/L3 safety checks) — never overwriting live `publishedContent` directly.
- **Code Authoring & Verification:** Keep architectures modular and clearly scaffolded, preserve canonical item IDs across languages and age tiers, separate learner copy from educator/admin rationale, and verify changes with unit tests, TypeScript checks, and Firestore rules validation.

