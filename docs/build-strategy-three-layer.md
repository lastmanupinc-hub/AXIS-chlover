# RealmForge on AXIS Chlover: Three-Layer Build Strategy

| | |
|---|---|
| **Status** | Draft for founder review. Proposed in a PR. Nothing in it is implemented yet. |
| **Prepared** | 2026-12-01 |
| **Repo baseline** | `main` @ `6336169`, "feat: initial commit — MCP monorepo, McpServer, fintech tools, 31 tests, all release gates pass" (2026-04-21) |
| **Vision source** | `PROJECT_BACKGROUND_AND_RESTART.md`, the only file in the repo that describes RealmForge |
| **Companion** | [`docs/pilot-proposal.md`](./pilot-proposal.md) |

> **Not legal advice.** Every statute and regulation cited below was checked against a primary or official source on 2026-12-01, and the links are in §8. Before any non-family child uses the product (the Layer 3 gate), a lawyer who handles children's privacy should review §6. Anything marked **[UNVERIFIED]** still needs that confirmation.

---

## 0. Executive summary

1. **The repo has no RealmForge product code.** Apart from the vision document, every file is either (a) a working, tested, generic **MCP JSON-RPC server library** (`packages/server`) or (b) a **fintech-domain MCP demo** (`apps/api/src/server.ts`) and about 115 generated AXIS artifacts (marketing, commerce, SEO, brand). None of them mention education, Godot, Supabase, journals or standards. Section 1 checks the audit's claims against the actual files.
2. **The foundation is still worth keeping.** `packages/server` has 31 passing tests and a clean registry for tools, resources and prompts. The `apps/api` HTTP shell already enforces a body-size limit, content-type checks and a health endpoint. The fintech `audit_log` and `compliance_evidence_packages` table designs (append-only, `payload_hash`, `trace_id`, `manifest_hash`) are close to what the Adventure Journal and transcript export need. The plan reuses these pieces, adds RealmForge domain code beside them, and moves the generated clutter to an archive. No rewrite.
3. **Layer 1 (pilot-complete)** is one playable Godot world, a Supabase project, a `realm-core` TypeScript package and a re-pointed `apps/api`. Ten testable exit criteria (§3.4) define "done". They come down to: the full loop runs end to end, every loop step emits an event, and every journal entry carries at least one Indiana standard code.
4. **Layer 2 (one student, one school year)** turns the evidence into an Indiana-compliant attendance record and a plain-English transcript. It adds the parent dashboard (Next.js 15, shadcn/ui) and lets AI personalization run on real session data behind a parent-reviewable boundary.
5. **Layer 3 (multi-student cohort)** cannot start until the controls in §6 exist. Those controls cover COPPA (16 CFR Part 312, as amended at 90 FR 16918; compliance date **2026-04-22**, already in force), FTC Act §5, Indiana's compulsory-attendance and homeschool provisions, and Indiana's CDPA (IC 24-15, in force 2026-01-01). FERPA is treated as a design standard and is not legally triggered. Cohort mode also requires two product changes to the vision: (a) open-ended capture of "family/home-life details" is **off by default** and needs separate parent opt-in, and (b) the "Roblox-style addictive" mechanics are bounded by parent-set time limits, with no manipulative design patterns (§6.6).
6. **Two citation corrections:**
   - **IC 20-33-2-12** is the curriculum exemption for non-accredited nonpublic schools. It is not the "equivalent instruction" section. The equivalent-instruction duty is **IC 20-33-2-28**, the days requirement is **IC 20-33-2-5**, and the daily attendance-record duty is **IC 20-33-2-20**.
   - The audit's suggestion of the **IDOE non-public education office as a pilot funder** doesn't hold up. IDOE's homeschool contact is Student Pathways, and IDOE states that it "does not accept, maintain, or validate educational records for students who are homeschooled". It is a stakeholder, not a funder (see the pilot proposal).

---

## 1. Current-state inventory: verified against `main`

### 1.1 Assessment notes vs. reality

| Assessment note | Verified reality (2026-12-01) | Impact |
|---|---|---|
| "94 files, 8,494 LOC" | **137 tracked files** (68 `.md`, 34 `.json`, 15 `.ts`, 12 `.yaml`, 3 `.mjs`, 2 `.tsx`, 1 `.css`, plus dotfiles). The 94-file count comes from the AXIS snapshot taken *before* the monorepo was added (`.ai/context-map.json`, generated 2026-04-21T04:03Z). | The generated docs (`architecture-summary.md`, `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.ai/*`) describe a repo that no longer exists. Don't use them as onboarding sources. |
| "6 TypeScript files (427 LOC)" | 15 `.ts`/`.tsx` files, **2,053 LOC**. Product TypeScript is 1,452 LOC across `packages/server/src/**` and `apps/api/src/server.ts`. | More real code than reported, but none of it is RealmForge. |
| "No tests" | **31 tests in 3 files, all passing** (`McpServer.test.ts` 14, `schema.test.ts` 10, `transports/http.test.ts` 7). Checked by running `npx vitest run`. | A test harness already exists. Reuse it. |
| "No lockfile" | `package-lock.json` (47 KB) is committed, and `npm ci` succeeds. | Fixed already. |
| "No CI/CD" | Correct. There is no `.github/` directory. `scripts/release-gate-v{1,2,3}.mjs` only check that build output exists. | Build it in Layer 1. |
| "0 routes" | `apps/api/src/server.ts` serves **3 routes**: `GET /v1/health`, `GET /.well-known/mcp.json`, `POST /mcp` (JSON-RPC 2.0). | Correct that there are no product routes. |
| "0 SQL tables" | Correct. No migrations exist, and no database is connected. `server.ts` declares 9 *fintech* tables as in-memory constants (`DOMAIN_TABLES`). | All data work is new. |
| "31 domain models" | These are MCP protocol interfaces from the root `spec.types.ts` (`InitializeParams`, `PromptMessage`, and so on), plus 2 from `generative-sketch.ts` and `generated-component.tsx`. None are education domain models. | The domain model is still to be designed (§3.2). |
| "`apps/api/src/server.ts` is a 19 KB server the scanner missed, more working backend than credited" | Size confirmed: **19,158 bytes, 497 lines**. Content: an **MCP server for a *fintech* domain** (ledger, payments, mandates, settlements, disputes, KYC/AML, PSD2 SCA). It registers 6 tools, 4 resources and 3 prompts, and every tool returns **static template text** (for example, `harden_partial_repo` prints a fixed 6-item list). It has no persistence, no auth and no RealmForge logic. | It is a useful HTTP/MCP shell, but it is **not** a RealmForge backend. Keep the shell and discard the fintech domain. |
| (not mentioned) | `npm run build` **fails**. `packages/server/src/transports/stdio.ts` imports `node:readline` and uses `process`, but `@types/node` isn't installed, so it raises TS2307/TS2580. Tests still pass because vitest doesn't typecheck. All three release gates therefore fail on a clean clone. | First Layer 1 work package (WP1.0). |
| "Agent layer 50%: MCP config + agent files" | `mcp-config.json` and `mcp-registry-metadata.json` describe the fintech server. `mcp/*.md` are generated templates for a fintech MCP package. | Re-point these to RealmForge authoring tools (§2). |
| Compliance pack: SOC2/GDPR/HIPAA gaps | `fullstack-epic/compliance-pack.md` (2.3 KB) is a generic template built from 0 detected tables. HIPAA isn't applicable to this product. GDPR applies only if EU children enroll, which is out of scope. The actual regimes are COPPA, FTC §5 and Indiana law (§6). | Replace it with `compliance/` artifacts (§6.9). |

### 1.2 What the product actually needs vs. what exists

| Vision component (from `PROJECT_BACKGROUND_AND_RESTART.md`) | Exists in repo? |
|---|---|
| Godot 4.3+ game, HTML5/PWA export | No |
| Adventure Seed selection | No |
| Realm evolution engine | No |
| Adventure Journal | No |
| Standards mapping (IAS ELA, Math, Science, Social Studies) | No |
| Supabase (Postgres, Auth, Realtime) | No |
| AI personalization (Edge Functions + Claude/Grok) | No |
| Parent dashboard (Next.js 15, Tailwind, shadcn/ui) | No (`dashboard-widget.tsx` and `generated-component.tsx` are 1–1.3 KB generated stubs) |
| 180-day / attendance logging | No |
| JSON-RPC server framework, tests, HTTP hardening | **Yes**: `packages/server`, `apps/api` |
| Append-only audit and evidence-bundle *patterns* | **Yes, as designs**: `DOMAIN_TABLES.audit_log` and `compliance_evidence_packages` in `apps/api/src/server.ts` |
| Design tokens / theme | Partially: `theme.css` (10 KB), `.ai/design-tokens.json`, `dark-mode-tokens.json`. All are generic (slate `#64748B`), not brand. |

---

## 2. Reuse / Build / Discard

**Disposition key:**
- **REUSE**: keep as is or with light edits.
- **ADAPT**: keep the structure and replace the domain.
- **ARCHIVE**: move with `git mv` to `archive/axis-generated/` so history and provenance survive, but the file stops misleading agents.
- **DISCARD**: delete in a later cleanup PR once the founder confirms.

### 2.1 Code

| Path | Disposition | Layer | Notes |
|---|---|---|---|
| `packages/server/src/McpServer.ts`, `protocol.ts`, `index.ts`, `schema/types.ts`, `transports/*` | **REUSE** | L1 | The JSON-RPC/MCP framework. Add `@types/node` (WP1.0). Its job in RealmForge is the *authoring and agent surface*: tools for generating quests, mapping standards and drafting journal entries, called by the founder's coding agents and by server-side jobs. It is not the child-facing API. |
| `packages/server/src/*.test.ts`, `transports/http.test.ts` | **REUSE** | L1 | Keep all 31. Extend the same vitest pattern to the new packages. |
| `apps/api/src/server.ts`: HTTP shell (`readBody` 1 MiB cap, 405/413/415 handling, `/v1/health`, `/.well-known/mcp.json`, `POST /mcp`) | **ADAPT** | L1 | Keep the shell. Add REST routes for the game client (§3.3) and token auth. |
| `apps/api/src/server.ts`: `DOMAIN_TABLES` (fintech), `COMPLIANCE_CONTROLS` (KYC, AML, PSD2), all 6 tools, 4 resources, 3 prompts | **DISCARD** (replace) | L1 | Replace with RealmForge tools: `map_activity_to_standards`, `draft_journal_entry`, `propose_realm_evolution`, `generate_quest_from_seed`, `coverage_report`. |
| `DOMAIN_TABLES.audit_log` design (`append_only`, `payload_hash_required`, `trace_id_required`) | **ADAPT** | L1→L3 | Becomes the `audit_log` table (§3.2, §6.5). |
| `DOMAIN_TABLES.compliance_evidence_packages` design (`manifest_hash`, `exportable_bundle`) | **ADAPT** | L2 | Becomes `transcript_exports`: a hashed, reproducible export bundle of the journal and attendance. |
| `apps/api/package.json`, `tsconfig.json`, root `package.json`, `tsconfig.base.json`, `vitest.config.ts`, `package-lock.json` | **REUSE** | L1 | Add the new workspaces. |
| `scripts/release-gate-v1..v3.mjs` | **ADAPT** | L1 | Turn them into CI steps (build, test, typecheck, plus new privacy gates in §6.8). |
| `spec.types.ts`, `protocol-spec.md` (root) | **ARCHIVE** | — | Duplicate `packages/server/src/protocol.ts`. |
| `dashboard-widget.tsx`, `generated-component.tsx`, `embed-snippet.ts`, `generative-sketch.ts`, `remotion-script.ts` | **ARCHIVE** | — | Generated stubs that aren't imported anywhere. |
| `theme.css`, `.ai/design-tokens.json`, `dark-mode-tokens.json`, `component-library.json`, `component-theme-map.json` | **ADAPT (reference only)** | L2 | Use as a token schema when RealmForge brand tokens are set up in the dashboard. |

### 2.2 Generated documents (about 100 files)

| Group | Paths | Disposition |
|---|---|---|
| Vision | `PROJECT_BACKGROUND_AND_RESTART.md` | **REUSE**. This is the canonical spec. Add an addendum link to this document instead of editing the vision. |
| Agent instructions | `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.ai/*` | **ADAPT** in WP1.0. Regenerate by hand so they describe RealmForge, the real file tree, the real commands (`npm ci`, `npm test`), and the privacy rules in §6.8. As they stand, they tell agents the repo is a "Markdown library" with fintech tools. |
| AXIS assessment outputs | `architecture-summary.md`, `fullstack-epic/*`, `repo-run-stats.json`, `dependency-hotspots.md`, `route-priority-map.md`, `schema-recommendations.json`, `source-map.json`, `citation-index.json` | **ARCHIVE**. Keep as a snapshot of the 2026-04-21 audit. |
| MCP templates | `mcp/*`, `mcp-config.json`, `mcp-registry-metadata.json`, `server-manifest.yaml`, `capability-registry.json`, `connector-map.yaml` | **ADAPT** `mcp-config.json` to list the RealmForge authoring tools. **ARCHIVE** the fintech files (`mcp/fintech-*`, `mcp/core-implementation-artifacts.md`) and the other templates. |
| Commerce, marketing and growth | `agent-purchasing-playbook.md`, `checkout-flow.md`, `commerce-registry.json`, `product-schema.json`, `negotiation-rules.md`, `funnel-map.md`, `cro-playbook.md`, `ab-test-plan.md`, `campaign-brief.md`, `channel-rulebook.md`, `social-pack.md`, `sequence-pack.md`, `messaging-system.yaml`, `meta-tag-audit.json`, `.ai/seo-rules.md`, `linking-policy.md`, `collection-map.md` | **ARCHIVE**, then **DISCARD**. Several conflict with the product's values or with COPPA: A/B tests and conversion funnels aimed at a child audience, and agent purchasing. Under §6, behavioral experimentation on children's personal data needs a basis under the "internal operations" exception, or consent. |
| Media and brand generation | `brand-board.md`, `brand-guidelines.md`, `voice-and-tone.md`, `storyboard.md`, `scene-plan.md`, `poster-layouts.md`, `render-config.json`, `canvas-spec.json`, `asset-*.md`, `variation-matrix.json`, `layout-patterns.md`, `theme-guidelines.md`, `ui-audit.md`, `content-*.md` | **ARCHIVE**. Reread `voice-and-tone.md` and `storyboard.md` when writing "Realm Echo" voice lines in L1, but they aren't RealmForge-specific. |
| Process templates | `workflow-pack.md`, `workflow-registry.json`, `automation-pipeline.yaml`, `postdevelopment-hygiene.yaml`, `weekly-hygiene-full.yaml`, `refactor-checklist.md`, `root-cause-checklist.md`, `incident-template.md`, `tracing-rules.md`, `test-generation-rules.md`, `token-budget-plan.md`, `cost-estimate.json`, `policy-pack.md`, `vault-rules.md`, `obsidian-skill-pack.md`, `notebook-summary.md`, `research-threads.md`, `study-brief.md`, `superpower-pack.md`, `template-pack.md`, `parameter-pack.json`, `graph-prompt-map.json`, `prompt-diff-report.md`, `artifact-spec.md`, `export-manifest.yaml` | **ARCHIVE**. `incident-template.md` and `test-generation-rules.md` are worth a reread when drafting `compliance/incident-response.md` (L3) and test conventions (L1). |

**The cleanup is a separate PR (WP1.0b).** This PR only adds `docs/`.

---

## 3. Layer 1: Complete through pilot (evidence-generation layer)

**Goal:** one playable demo world for the founder's daughter that proves the core loop below, with every step instrumented:

> Seed → Session → Evolution → Journal → Standards

**Grade assumption:** the repo doesn't state her grade. This document **assumes Grade 4 (about age 9–10)** for the standards examples. Change `student_profile.grade_band` and the seed standards set if that's wrong. Anything under age 13 is a "child" for COPPA and for IC 24-15-2-6.

### 3.1 Target repository layout (additive; nothing existing is rewritten)

```
apps/
  api/                 # ADAPT: existing HTTP+MCP shell → RealmForge API (REST for game, MCP for authoring)
  game/                # BUILD: Godot 4.3+ project (GDScript); HTML5 export → Vercel static/PWA
  dashboard/           # BUILD (L2): Next.js 15 App Router + TS + Tailwind + shadcn/ui
packages/
  server/              # REUSE: McpServer framework (+@types/node)
  realm-core/          # BUILD: pure TS domain logic — seeds, evolution rules, standards mapper, journal composer, day-counter
  standards-in/        # BUILD: versioned JSON of Indiana Academic Standards (2023 IAS) used by mapper
supabase/
  migrations/          # BUILD: SQL schema + RLS policies
  functions/           # BUILD (L2): Edge Functions for AI personalization (Deno)
  seed.sql             # BUILD: demo data (synthetic only)
compliance/            # BUILD (L3): policies, DPAs register, retention schedule, consent text versions
docs/                  # this strategy + pilot proposal
archive/axis-generated/# ARCHIVE target (WP1.0b)
```

**Why `realm-core` is a separate TypeScript package:** the parts that matter for evidence (standards mapping, day counting, journal composition) need to be deterministic, unit-testable, and run on the server. Godot doesn't own them. The Godot client stays a "thin, fun" layer that reports *what happened*. The server decides *what it means educationally*. That split also keeps AI calls and standards logic out of the child's device.

### 3.2 Layer 1 data model (Supabase Postgres)

All tables live in a dedicated schema. RLS is enabled from day one, even with only one student, so Layer 3 doesn't need a retrofit.

| Table | Key columns | Notes |
|---|---|---|
| `households` | `id`, `created_at` | Tenant boundary. Layer 1 has 1 row. |
| `guardians` | `id`, `household_id`, `auth_user_id` (Supabase Auth), `role` (`parent_admin`, `parent_viewer`) | The parent is the only authenticated human. |
| `students` | `id`, `household_id`, `display_name` (pseudonym), `birth_year` (year only), `grade_band` | **No** full name, DOB, address, photo or email. Data minimization from day one. |
| `device_tokens` | `id`, `student_id`, `token_hash`, `revoked_at` | The child plays through a parent-issued device token with no child login. |
| `adventure_seeds` | `id`, `key`, `theme`, `mood_tags[]`, `default_quest_templates[]`, `standards_hint[]` | Authored content, not personal information. |
| `sessions` | `id`, `student_id`, `seed_id`, `started_at`, `ended_at`, `active_seconds`, `client_version` | `active_seconds` is computed from heartbeats, not wall-clock time. |
| `events` | `id`, `session_id`, `student_id`, `type` (enum, allow-listed), `payload` (jsonb, validated by a JSON Schema per type), `occurred_at`, `trace_id` | **The instrumentation backbone.** No free-text child input in L1 (see §3.5). |
| `realm_state` | `student_id`, `version`, `biomes[]`, `unlocks[]`, `grade_band`, `updated_at` | Append a new version on each evolution, so history is replayable. |
| `realm_evolutions` | `id`, `student_id`, `session_id`, `from_version`, `to_version`, `rules_fired[]`, `diff` | Each row records why the world changed. |
| `standards` | `code` (e.g. `4.CA.1`), `subject`, `grade`, `text`, `source_doc`, `version` (`IAS-2023`) | Loaded from `packages/standards-in`. |
| `activity_standard_map` | `activity_key`, `standard_code`, `evidence_strength` (`touch`, `practice`, `apply`) | Authored mapping from game mechanics to standards. |
| `journal_entries` | `id`, `student_id`, `session_id`, `entry_date`, `narrative` (plain English), `standards[]`, `evidence_event_ids[]`, `generated_by` (`rules`, `ai`), `parent_edited` | Every claim links back to event IDs. |
| `audit_log` | `id`, `actor_type`, `actor_id`, `action`, `entity_type`, `entity_id`, `occurred_at`, `trace_id`, `payload_hash` | ADAPTED from the fintech design. Append-only: insert-only grants, plus a trigger that rejects UPDATE and DELETE. |

### 3.3 API surface added to `apps/api`

| Route | Caller | Purpose |
|---|---|---|
| `POST /v1/sessions` `{seed_id}` | game (device token) | Start a session and return a quest bundle for the seed. |
| `POST /v1/sessions/:id/events` (batched, ≤ 1 MiB, the existing `readBody` cap) | game | Ingest allow-listed events. Unknown `type` returns 422. |
| `POST /v1/sessions/:id/end` | game | Close the session and run evolution and journaling. Returns the realm diff for the "Realm evolves" moment. |
| `GET /v1/realm` | game | Current `realm_state`. |
| `GET /v1/seeds` | game | Seeds available at the current grade band. |
| `GET /v1/journal?from&to`, `GET /v1/coverage` | parent (Supabase JWT) | Read the evidence. L1 serves JSON; the L2 dashboard renders it. |
| `GET /v1/health`, `/.well-known/mcp.json`, `POST /mcp` | existing | Unchanged. MCP gets the RealmForge authoring tools. |

### 3.4 Work packages (sequenced)

| WP | Work | Depends on | Output |
|---|---|---|---|
| **1.0** | **Make the baseline green.** Add `@types/node` to `packages/server` devDependencies so `npm run build` and all three release gates pass. Add `.github/workflows/ci.yml` (`npm ci`, `typecheck`, `build`, `test`, `release:gate:*`). Rewrite `AGENTS.md`/`CLAUDE.md` for RealmForge. | — | Green CI on `main`. |
| 1.0b | Archive PR: `git mv` everything marked ARCHIVE in §2 to `archive/axis-generated/`. | 1.0 | Clean tree. |
| **1.1** | `packages/standards-in`: hand-curate a JSON of the 2023 IAS **Grade 4** standards for Math, ELA, Science and Social Studies (§3.6), with source PDF and version. Write a validation test that every code is unique and has a subject, grade and text. | 1.0 | `standards-in@0.1.0` |
| **1.2** | Supabase project, `supabase/migrations/0001_core.sql` (§3.2), RLS policies, append-only trigger on `audit_log`, `seed.sql` with synthetic data. Local dev via `supabase start`. | 1.0 | Schema plus RLS tests (pgTAP, or SQL run from vitest). |
| **1.3** | `packages/realm-core`: pure functions, each with vitest cases: `selectQuests(seed, realm, gradeBand)`, `evolveRealm(realm, sessionEvents) → {diff, rulesFired}`, `mapToStandards(events, activityMap) → StandardEvidence[]`, `composeJournal(session, evidence) → JournalEntry` (template-based, no AI in L1), `countActiveSeconds(heartbeats)`. | 1.1 | `realm-core@0.1.0` |
| **1.4** | `apps/api`: replace the fintech domain with the RealmForge routes in §3.3 and the Supabase client; device-token auth for the game and Supabase JWT for the parent; Zod validation for each event `type` (Zod is already a root dependency); write each mutation to `audit_log`; register MCP authoring tools that wrap the `realm-core` functions. | 1.2, 1.3 | API with route tests extending the `http.test.ts` pattern. |
| **1.5** | `apps/game` (Godot 4.3+): one hub plus **one demo biome**. Seed picker with 3–5 seeds. One obby quest, one tycoon/build quest and one roleplay quest, each mapped to at least 2 standards. A "no fail state" handler (collapse or eruption becomes a story branch event). An end-of-session evolution animation that consumes the diff. A heartbeat every 15 s while the window is focused and input is active. Offline queue for events. HTML5 export. | 1.4 (contract), and 1.3 for the evolution rules | Playable world at a Vercel preview URL behind a parent password. |
| **1.6** | Instrumentation completeness: an event catalog in `docs/events.md` and a CI test that asserts every loop transition emits its event, using a synthetic session replay through `realm-core` and the API. | 1.4, 1.5 | Event-coverage report. |
| **1.7** | Minimal parent read view: a single server-rendered page in `apps/api` or a stub in `apps/dashboard` that lists sessions, journal entries and standards touched. The full dashboard is L2. | 1.4 | Parent can see the evidence. |
| **1.8** | Pilot dry run: the daughter plays at least 10 sessions over at least 2 weeks. The founder reviews every journal entry and marks each as accurate, edited or wrong. | 1.5–1.7 | Data for exit criteria 8–10. |

**Critical path:** 1.0 → 1.1 → 1.3 → 1.4 → 1.5 → 1.8. Godot UI work (1.5) can start against a mocked API once the 1.4 contract (OpenAPI or TypeScript types exported from `apps/api`) is frozen.

### 3.5 Layer 1 privacy guardrails (cheap now, expensive to retrofit)

- **No free-text or voice capture from the child in L1.** Choices are structured (seed picks, build actions, dialogue options). This sidesteps the vision's "family/home-life details she naturally shares" until Layer 2's parent-reviewed design (§4.4).
- **No AI calls in L1.** Journal entries come from templates in `realm-core`, so the evidence base is deterministic and auditable before any model enters the loop.
- **No third-party analytics, ad or attribution SDKs** in the Godot export or the API. CI greps for known SDK identifiers (§6.8).
- RLS is on, and `audit_log` is append-only from the first migration.

### 3.6 Standards seed set (2023 Indiana Academic Standards, Grade 4, assumed grade)

Codes were checked against IDOE correlation guides and standards PDFs (§8). The text is summarized here; store the official text in `packages/standards-in`.

| Game mechanic (demo biome) | Standard codes | Evidence strength |
|---|---|---|
| Tycoon: buy and sell materials, track coins, run a "shop" | `4.CA.1` (multi-digit multiplication), `4.CA.2` (division with remainders), `4.M.3` (four-operation word problems incl. money), `4.E.6` (profit as an incentive) | apply |
| Build: measure and cut beams, fit structures | `4.M.1` (measure to ¼ in, ⅛ in, mm), `4.M.2` (unit conversion), `4.G.1`–`4.G.3` (parallelograms, angles, classifying shapes) | practice/apply |
| Builder's log: resource tallies shown as bar graph or line plot | `4.DA.1` (represent and interpret data) | practice |
| Obby: an energy-and-speed course (ramps, collisions) | `4-PS3-1`, `4-PS3-3` (energy and speed, collisions) | touch/practice |
| Erosion biome event: the river carves the canyon over many sessions | `4-ESS2-1` (weathering and erosion), `4-ESS1-1` (rock layers), `4.G.4` (glaciers shaped Indiana) | touch/practice |
| Roleplay: the Realm's town council writes its charter | `4.C.1` (purposes of Indiana's Constitution), `4.W.1` (opinion writing, via dialogue choices in L1 and free text in L2) | touch |
| Lore scrolls: read and choose a quest from in-world text, charts and maps | `4.RC.6` (text features), `4.RC.8` (reasons and evidence) | practice |
| Indiana history quest line, e.g. Vincennes 1779 | `4.H.3` | touch |

### 3.7 Layer 1 exit criteria ("pilot-complete")

Each criterion is checked automatically in CI or by a dated founder sign-off recorded in `audit_log`.

1. **Green baseline.** On a clean clone, `npm ci && npm run typecheck && npm run build && npm test && npm run release:gate:v1 && …v2 && …v3` exits 0, and CI runs it on every PR.
2. **Loop E2E.** An automated test (API plus a headless replay) shows: seed selected → session started → at least 20 events ingested → session ended → `realm_evolutions` row created with a non-empty `diff` → at least 1 `journal_entries` row → each entry has at least 1 `standards[]` code that exists in `standards`.
3. **Playable.** The Godot HTML5 build loads in under 10 s on desktop Chrome and iPhone Safari (installed PWA), and one full session completes with no console errors. Verified manually and logged.
4. **No-fail invariant.** No code path shows a score, grade, red mark, pass/fail or leaderboard. A CI test asserts that `events.type` has no `score`/`grade` types and that the UI string table contains none of the banned words.
5. **Evolution is visible.** At least 3 distinct evolution rules fire during the dry run, and the daughter sees a world change at session end.
6. **Instrumentation completeness.** 100% of loop transitions in `docs/events.md` emit events (CI test from WP1.6). Fewer than 1% of events are rejected by schema validation during the dry run.
7. **Traceability.** 100% of journal statements link to `evidence_event_ids`, and the parent can drill from an entry to the raw events.
8. **Journal accuracy.** In the founder's WP1.8 review, at least 90% of journal entries are marked accurate or lightly edited.
9. **Standards breadth.** The dry run produces evidence for at least 15 distinct standard codes across at least 3 of the 4 subjects.
10. **Privacy baseline.** RLS tests pass. `audit_log` rejects UPDATE and DELETE. No third-party SDK identifiers are in the build. No child free-text fields exist in the schema.

---

## 4. Layer 2: One school year, one student

**Goal:** a full Indiana school year with the daughter. The year runs July 1–June 30, the window IDOE's homeschool FAQ uses for counting 180 instructional days. By the end, the journal is a real transcript, standards coverage is measured, the parent dashboard is in daily use, and AI personalization runs on real session data.

### 4.1 Work packages

| WP | Work | Depends on |
|---|---|---|
| **2.1** | **Attendance and instructional-day ledger.** Add a `school_years` table (`household_id`, `start_date`, `end_date`, `required_days`, default 180, parent-editable because IC 20-33-2-5 ties the number to the local public school's session days). Add an `instruction_days` table (`date`, `student_id`, `source` = `auto` or `parent`, `minutes`, `parent_confirmed_at`, `note`). An auto-proposal is created when active minutes pass a parent-set threshold. **The parent confirms each day.** The law leaves it to the parent to decide which days school is in session, so the system proposes and does not decide. Off-platform learning (field trips, co-op, reading) can be logged by the parent. Export a daily attendance record (CSV/PDF) for a request under IC 20-33-2-20(c). | L1 |
| **2.2** | **Transcript composer.** `realm-core.composeTranscript(year)` produces a plain-English course narrative per subject, built from journal entries, standards evidence and attendance totals. It cites example artifacts and **never shows scores or grades**. If the parent wants letter grades for a college application, the parent enters them; the system never generates them. Export a hashed bundle (`transcript_exports`, adapted from `compliance_evidence_packages`) with a `manifest_hash`, so any re-export is verifiable. | 2.1 |
| **2.3** | **Standards coverage reporting.** `coverage_report` (MCP tool plus API) gives coverage by subject, domain and standard, using evidence strength and recency. It shows "gaps you might enjoy next" as **content-planning input for the parent and the adaptation engine, never as a deficit view for the child.** | L1 |
| **2.4** | **Parent dashboard** (`apps/dashboard`, Next.js 15 App Router, TypeScript, Tailwind, shadcn/ui). Pages: Today, Journal (edit and annotate), Attendance (confirm days, add off-platform days), Standards coverage, Transcript export, Realm viewer, Settings (time limits, seeds allowed, AI on/off, data export and delete). Auth is Supabase Auth with MFA for the `parent_admin` role. | 2.1–2.3 |
| **2.5** | **AI personalization v1** (`supabase/functions/personalize`): see §4.4. | 2.3, L1 data |
| **2.6** | **Content expansion:** 3–4 more biomes, so each subject has a home, plus the grade-band "level up" flow that the child triggers. | L1 |
| **2.7** | **Ops:** nightly Supabase backup and a monthly restore test (from the compliance pack's evidence plan); uptime check on `/v1/health`; structured logs with `trace_id`; error tracking that is self-hosted or configured with PII scrubbing and no session replay. | L1 |
| **2.8** | **Quarterly founder review ritual:** export the transcript draft, review coverage, record reflections in `audit_log` (doubles as Layer 3 evidence). | 2.2–2.4 |

### 4.2 Layer 2 success metrics (measured, not graded)

| Metric | Target | Source |
|---|---|---|
| Confirmed instructional days, July 1–June 30 | **≥ 180**, or the local public-school day count if the parent sets it | `instruction_days` |
| Daily attendance record completeness | 100% of confirmed days have a date, minutes and source | `instruction_days` |
| Standards coverage: grade-band standards with ≥ 1 *apply*-level evidence | ≥ 70% Math, ≥ 60% ELA, ≥ 50% Science, ≥ 50% Social Studies (parent-adjustable). These are **targets for content planning, not for the child.** | `coverage_report` |
| Transcript usefulness | The parent rates the year-end transcript usable without rewriting (≥ 4 of 5) | Founder review |
| Journal accuracy (sustained) | ≥ 90% accurate or lightly edited, sampled monthly | Dashboard edits |
| Voluntary participation | The child starts ≥ 70% of sessions herself, not parent-prompted (an in-app "who started this" choice) | `sessions` |
| Return after a failure event | ≥ 80% of "failure-as-data" moments are followed by a retry or a branch within the same or next session | `events` |
| AI suggestion acceptance | Parent approves ≥ 60% of AI-proposed evolutions or quests, which shows the AI adds value | `ai_proposals` |
| Parent time on record-keeping | ≤ 15 min per week, self-reported | Monthly check-in |
| Reliability | No more than 2 sessions lost to bugs per month; restore test passes monthly | Ops |

### 4.3 Layer 2 exit criteria

1. A year-end transcript bundle is exported, hash-verified, and approved by the parent.
2. The attendance ledger shows at least the required number of parent-confirmed days and is exportable as a daily record.
3. All §4.2 targets are met, or each miss has a written explanation that feeds into Layer 3 design.
4. AI personalization has run for at least 3 months with the §4.4 boundary in place, and every AI output is reviewable in the dashboard.
5. The Layer 3 compliance controls in §6 marked **"build in L2"** are implemented and tested against the one-household dataset.

### 4.4 AI personalization boundary (design rules that carry into Layer 3)

1. **Inputs:** structured session aggregates only (seed choices, time per activity, standards evidence, realm state, parent-entered interest tags). In L2, child free text is collected only if the parent enables it, and it is passed through on-server redaction (names, places, contact details) before any model call.
2. **"Family/home-life learning"** becomes **parent-curated "Family Lore" cards.** The parent writes or approves short facts the Realm can use, such as "loves her dog Pepper" or "Grandpa farms soybeans". The model never mines the child's chats for family details. This keeps the "world reshapes around her" promise while satisfying data minimization (§6.4).
3. **Outputs are proposals.** They are stored in `ai_proposals` and validated by `realm-core` against a schema and a content-safety allow-list. In cohort mode, the parent can require approval before anything goes live.
4. **Vendors:** called only from server-side Edge Functions, under API terms that don't use inputs for model training, with zero or minimal retention where the vendor offers it. Records are kept in `compliance/vendor-register.md`. The specific contract terms for each vendor (Anthropic, xAI) must be confirmed in writing before L3 **[UNVERIFIED]**.
5. **Failover:** if an AI call fails or a proposal is rejected, the deterministic `realm-core` rules run, so play never blocks on AI.

---

## 5. Layer 3: One school year, multi-student cohort

**Goal:** a cohort of Indiana homeschool families (see `docs/pilot-proposal.md`) runs a full school year. Each family is its own nonpublic school under Indiana law. RealmForge is an online service directed to children and **is the COPPA "operator"**.

### 5.1 Work packages

| WP | Work | Depends on |
|---|---|---|
| 3.1 | Lawyer review of §6 and of the notices and consent text. Decide on a legal entity, since a nonprofit status affects IC 24-15 and funding. | L2 exit |
| 3.2 | Consent ledger and verifiable parental consent flow (§6.1, §6.2). | 3.1 |
| 3.3 | Multi-household RLS hardening and the RBAC matrix (§6.5). Penetration test of the tenant boundary. | L2 schema |
| 3.4 | Retention and deletion pipeline (§6.3, §6.4). | 3.2 |
| 3.5 | Written information security program and incident response (§6.5). | 3.1 |
| 3.6 | Vendor DPAs and the third-party disclosure register (§6.2). | 3.1 |
| 3.7 | Privacy CI gates (§6.8). | L1 CI |
| 3.8 | Cohort onboarding: family guide, help desk, and a support channel that never asks for child personal information. | 3.2–3.7 |
| 3.9 | Evaluation reporting for funders (pilot proposal measurement plan), using de-identified, aggregated data and an explicit consent line for it. | 3.2 |

### 5.2 Layer 3 exit criteria

1. Every row in §6's control matrix has an implemented control, an automated test or documented evidence, and an owner.
2. Each enrolled child has a `consents` row with a verified method *before* their first event. Checked by a DB constraint plus a CI test.
3. A full-household deletion request runs end to end within the published SLA, with a tombstone in `audit_log` and a purge of backups within the stated backup-retention window.
4. Every family receives a transcript and attendance bundle at year end, and families who leave get theirs on exit.
5. Zero data disclosures to third parties beyond those listed in the online notice. Confirmed by a vendor register audit and network egress allow-list logs.
6. The lawyer signs off on the online notice, direct notice, retention policy and security program **before the first non-founder child plays**.
7. The pilot evaluation report (de-identified) is produced for funders.

---

## 6. Layer 3 compliance architecture: requirement → control → artifact

**Applicability summary**

| Regime | Applies? | Why |
|---|---|---|
| **COPPA**: 15 U.S.C. §§6501–6506; 16 CFR Part 312 as amended at 90 FR 16918 (Apr 22, 2025); effective 2025-06-23; **compliance date 2026-04-22** (except §312.11(d)(1), (d)(4), (g)) | **Yes**, for any child under 13 | RealmForge is a child-directed online service that collects personal information, including persistent identifiers. The founder's own daughter alone is arguably outside the commercial-operator context, but **Layer 3 is clearly in scope.** |
| **FTC Act §5** (15 U.S.C. §45) | **Yes** | Deceptive or unfair practices. Every privacy promise in the notice must be true in the code, and dark patterns aimed at children carry enforcement risk. |
| **FERPA** (20 U.S.C. §1232g; 34 CFR Part 99) | **Generally no** | 34 CFR §99.1 applies FERPA to educational agencies and institutions that receive funds under programs administered by the U.S. Department of Education. Indiana homeschools are non-accredited nonpublic schools run by parents and don't receive those funds. **It becomes relevant** if RealmForge contracts with a public school, a school corporation, IDOE or an accredited nonpublic school taking federal funds, or with a homeschool student's dual enrollment under IC 20-33-2-12(b). In those cases RealmForge would act under the school-official exception (34 CFR §99.31(a)(1)) and would need direct-control and redisclosure limits. **Adopt it as a design standard now:** parent access, amendment and disclosure logging. |
| **Indiana compulsory attendance / homeschool**: IC 20-33-2-5, -12, -20, -21, -27, -28 | **Yes, for families** | Obligations fall on parents. RealmForge's job is to *help families produce* the records. |
| **Indiana CDPA**: IC 24-15, effective 2026-01-01 | **Likely no (threshold)** | Applies only to controllers processing ≥ 100,000 Indiana consumers, or ≥ 25,000 with more than 50% of revenue from data sales (IC 24-15-1-1(a)). Nonprofits are exempt (IC 24-15-1-1(b)(4)). If it ever applies, a known child's data is "sensitive data" (IC 24-15-2-28(3)), it must be processed per COPPA (IC 24-15-4), and COPPA compliance satisfies its parental-consent duty (IC 24-15-1-3). **Design to it anyway:** the rights in §6.3 cover it. |
| **Indiana social media law**: IC 24-16 (HEA 1408-2026, P.L.100-2026), effective 2027-01-01 | **No** | Applies to "social media providers" meeting usage and size thresholds (IC 24-16-2-5). RealmForge has no user-to-user content sharing in this plan. **Keep it that way:** any future child-to-child sharing feature triggers review. |
| **Indiana K-12 student-data or ed-tech operator statute** | **None found** | No SOPIPA-style Indiana statute was identified for ed-tech operators (secondary source, §8). **[UNVERIFIED]**: confirm with counsel. |
| HIPAA, SOC2, GDPR (from `fullstack-epic/compliance-pack.md`) | HIPAA no. SOC2 voluntary. GDPR no. | No covered entity. SOC2 is a possible future trust signal. Families are Indiana-only. |

### 6.1 COPPA: notice (§312.4) and verifiable parental consent (§312.5)

| Requirement | Control | Artifact (file/table) |
|---|---|---|
| **§312.4(d) online notice:** what is collected from children, how it's used, disclosure practices incl. the identities and categories of third parties and the purposes, and the **data retention policy (§312.10)**. Plus operator contact details. | A versioned privacy notice rendered on the marketing site and in the dashboard. The vendor list is generated from `compliance/vendor-register.md` so the notice can't drift from reality. | `compliance/privacy-notice/v{n}.md`, `notice_versions` table, CI test diffing the notice's vendor list against the register |
| **§312.4(b)–(c) direct notice to the parent** before collection, including the third-party disclosure options. | An email or dashboard notice is sent at enrollment with the exact consent text version. | `consent_text_versions`, `consents.notice_version_id` |
| **§312.5(a)(1) VPC before any collection, use or disclosure**, including for material changes. | **Hard gate:** a DB foreign key plus a check that a `students` row can't receive `events` until `consents.status='verified'`. The API returns 403 for device tokens of unconsented students. A material change to data practices bumps `consent_text_versions.material=true` and **blocks** play until re-consent. | `consents` (`id`, `guardian_id`, `student_id`, `scope[]`, `method`, `verified_at`, `notice_version_id`, `revoked_at`); RLS; trigger on `events` |
| **§312.5(a)(2) separate consent for third-party disclosure** unless it is integral to the service. The FTC states that disclosures for monetary compensation, advertising, or **developing or training AI** are never integral. | Consent scopes are split: `core` (gameplay, journal, attendance), `ai_personalization` (disclosure to an AI vendor, a separate toggle that defaults **off** in cohort mode), and `research_aggregate` (de-identified evaluation). The product must work fully with `core` only, falling back to deterministic `realm-core` rules. **No disclosure for AI training, ever.** That is a contractual term with vendors and a line in the notice. | `consents.scope[]`; `supabase/functions/personalize` checks the scope before every call; `compliance/vendor-register.md` |
| **§312.5(b) VPC method** "reasonably calculated … to ensure that the person providing consent is the child's parent" | A method the Rule recognizes, e.g. a payment card transaction with notice, government ID check with deletion afterward, or knowledge-based or "text-plus" methods under the amended Rule **[UNVERIFIED: confirm the exact list in §312.5(b)(2) with counsel]**. Store only the method and timestamp, not the ID image. | `consents.method`, `consents.verified_at`; the VPC vendor is listed in the register |
| **§312.5(c) exceptions**, e.g. internal-operations persistent identifiers | Device tokens and session IDs are used only for "support for the internal operations", as documented in the notice per §312.4(d)(3). | `docs/events.md` with a purpose column; notice section |

### 6.2 Third parties, vendors and AI

| Requirement | Control | Artifact |
|---|---|---|
| §312.4(d)(2) identities and categories of third parties; §312.8 reasonable steps so that service providers and third parties maintain confidentiality, security and integrity | Vendor register with each vendor's purpose, data categories, region, retention, training use (must be "none"), and a DPA link. Covers Supabase, Vercel, the AI vendors, the email provider and the VPC provider. | `compliance/vendor-register.md` and `compliance/dpas/` (contracts stored offline; register holds the references) |
| AI vendor terms: no training, minimal retention | Use API or enterprise terms only, never consumer apps. Request zero-data-retention where offered. Contractual confirmation for each vendor is **[UNVERIFIED]** until the contracts are signed. Pseudonymize before sending: `display_name` is replaced with `Realm Keeper`, and Family Lore names are replaced with placeholders that are re-inserted server-side. | `supabase/functions/personalize/redact.ts`, unit tests with PII fixtures |
| **No behavioral advertising** (the persistent-identifier exception bars use for behavioral advertising or profiling; FTC §5) | No ads, no ad SDKs, no attribution, no data sales, no cross-context profiling. CI blocks known SDK identifiers. A network egress allow-list on Edge Functions and the API limits outbound calls to vendors in the register. | `.github/workflows/privacy-gates.yml`, `compliance/egress-allowlist.json` |
| No third-party analytics SDKs in the child build | First-party events only (`events` table). Product analytics run as SQL views over pseudonymous data. | Godot export presets, plus a CI scan of `apps/game/export/**` |

### 6.3 Parent rights: review, deletion and revocation (§312.6), plus IC 24-15 rights and FERPA-style access

| Right | Control | Artifact |
|---|---|---|
| §312.6(a)(1) a description of the specific types of information collected | Dashboard "Your child's data" page generated from the schema catalog | `apps/dashboard/app/data/page.tsx` |
| §312.6(a)(3) review the child's personal information, after verifying the parent's identity | `GET /v1/households/:id/export`: full JSON and CSV of all child rows, journal, events and AI proposals. Requires a fresh MFA step-up. | `apps/api` route; `audit_log` entry `action='export'` |
| §312.6(a)(2) refuse further use and collection, and direct deletion | "Pause" (revoke consent: tokens are revoked and ingestion stops) and "Delete" (the pipeline in §6.4). Deletion happens without having to cancel anything else. | `consents.revoked_at`, `deletion_requests` table |
| §312.6(c) may terminate the service for a child whose parent refused | Fine. The family still gets a final transcript and attendance export first. | Exit flow |
| Rectification (FERPA-style §99.20 analog; IC 24-15 correction right) | Parent can edit journal entries and attendance, with history kept | `journal_entries.parent_edited`, `audit_log` |
| Portability | Same export in an open format | Export route |

### 6.4 Data minimization (§312.7) and retention (§312.10)

| Requirement | Control | Artifact |
|---|---|---|
| §312.7: don't condition participation on disclosing more than is reasonably necessary | **Schema-level minimization:** `students` stores a pseudonym, birth *year* and grade band only. No child email, no photo or voice by default, no precise location (IP is truncated before logs; there is no geolocation API in the Godot build). Child free text is off by default. Family Lore is parent-written. | `supabase/migrations/*`; CI schema lint rejecting columns named `*email*`, `*address*`, `*phone*`, `dob`, `*lat*`/`*lng*` on child tables |
| §312.10: retain only as long as reasonably necessary; **no indefinite retention**; a **written retention policy** in the online notice | `compliance/retention-schedule.md`. **Proposed defaults [needs founder and counsel sign-off]:** raw `events` 13 months, then aggregated and purged. `journal_entries`, `instruction_days` and `transcript_exports` kept until the household deletes the account, or 24 months after the last activity, with a warning 60 days before. AI proposals 90 days. Backups 30 days, rolling. Consent records kept for the account's life plus 3 years, as proof of consent. | `pg_cron` job `purge_expired()`, `retention_runs` log table, alerts on failure |
| Secure deletion "using reasonable measures to protect against unauthorized access" | Deletion pipeline: (1) mark → (2) revoke tokens → (3) hard-delete child rows in dependency order → (4) write a tombstone to `audit_log` with no PII → (5) records age out of backups within 30 days → (6) send deletion requests to vendors in the register. Target SLA is **30 days [UNVERIFIED: COPPA sets no fixed SLA; counsel to confirm]**. | `supabase/functions/delete-household`, integration test with synthetic data |
| Attendance and transcript records belong to the family's school | Before deletion and at year end, prompt the family to download the records, because the Indiana record-keeping duty under IC 20-33-2-20 is **the parent's** | Exit flow |

### 6.5 Security program (§312.8, as amended: a written information security program)

| Requirement | Control | Artifact |
|---|---|---|
| A written program sized to the operator's scale and the sensitivity of the data, with a designated coordinator, annual (at least) risk assessment, safeguards, regular testing and monitoring, and annual (at least) evaluation and updates | Written ISP naming the founder as coordinator, a risk register and a review calendar | `compliance/information-security-program.md`, `compliance/risk-register.md` |
| Access control / RBAC | Roles: `parent_admin` (own household, full), `parent_viewer` (own household, read), `student_device` (own student, write events only), `operator_support` (no child data by default; break-glass with reason, time-boxed, logged), `service` (Edge Functions with a scoped key). **RLS on every table keyed on `household_id`.** The service-role key is never shipped to clients. | `supabase/migrations/*_rls.sql`, `docs/rbac.md`, RLS test suite (cross-household read must fail) |
| Authentication | Parent: Supabase Auth with MFA required for `parent_admin`. Child: no credentials; a device token issued by the parent, revocable and stored hashed. | `device_tokens.token_hash` |
| Encryption | TLS 1.2+ in transit with HSTS on the API and dashboard. Supabase-managed encryption at rest **[UNVERIFIED for the chosen plan tier; confirm in Supabase docs]**. Application-level encryption (pgsodium/Vault) for Family Lore and any child free text. | Migration plus a key-management note |
| Audit trail | `audit_log` is append-only (insert-only grant plus trigger). It records every read of child data by a non-parent role, every export, consent change, deletion and break-glass access. `payload_hash` and `trace_id` are required, reusing the fintech invariant design. | Migration and tests |
| Monitoring and incident response | Alerts on RLS policy errors, egress-deny hits, failed purges and auth anomalies. Incident runbook with parent notification. **Indiana breach notification:** IC 24-4.9 **[UNVERIFIED: confirm thresholds and timing with counsel]**. | `compliance/incident-response.md` (start from `incident-template.md`) |
| Change management | CI is required on `main`. Branch protection is recommended and is the founder's call; this plan doesn't change any settings. | `.github/workflows/ci.yml` |

### 6.6 FTC §5 and product design for children

The vision explicitly says the game should be "addictive". For a single child under a parent's eye, that's a parenting choice. **For a cohort it is a regulatory and reputational risk.** The FTC has acted against manipulative designs in games played by children, for example *Epic Games* (2022) **[cite the docket before external use]**. Controls:

- Parent-set daily time windows and session caps, enforced server-side (`households.settings.time_limits`), with a gentle in-world "the Realm sleeps" ending.
- **No real-money purchases, no paid loot boxes, no purchasable currency.** Random rewards are cosmetic and earned only.
- Streaks with "zero penalty for missing days" (already in the vision). No guilt messaging, no countdown pressure, no push notifications to the child.
- Every privacy and safety claim in marketing and notices maps to a test (§6.8).

### 6.7 Indiana homeschool law: what the product supports, and the correct citations

| Statute (verified, IC 2026) | What it requires (of the **parent/school**) | RealmForge support |
|---|---|---|
| **IC 20-33-2-5**: days of attendance | The child attends for the number of days public schools are in session (typically 180). | `school_years.required_days`, parent-editable, default 180 |
| **IC 20-33-2-28**: duty of parent; *equivalent instruction* | Unlawful not to send the child to public school for the full term **unless the child is being provided with instruction equivalent to that given in public schools.** "Equivalent" is not defined. | Standards coverage plus journal evidence help a parent *document* equivalence. The product never claims to certify it. |
| **IC 20-33-2-12**: non-accredited nonpublic schools | Exempt from IC 20/IC 21 curriculum and content requirements. Students may join specific programs at accredited schools with approval (12(b)), and state assessments are optional (12(c)). | Explains why aligning to standards is *voluntary* evidence, and why dual-enrollment partnerships could trigger FERPA (§6). **The user's citation of this section for "equivalent instruction" is corrected to -28.** |
| **IC 20-33-2-20**: attendance records | Every nonpublic school keeps an **accurate daily attendance record**, kept solely to verify enrollment and attendance on request of the Secretary of Education or the local superintendent (20(c)). No form is prescribed. | The `instruction_days` ledger and its daily export (WP2.1) |
| **IC 20-33-2-21**: attendance reports | On request from the Secretary of Education, a nonpublic school provides the number of students by grade level. | Dashboard "students by grade" one-click export |
| **IC 20-33-2-27**: parent's responsibility | Unlawful for a parent to fail to ensure attendance. | Context only |

IDOE's homeschool FAQ counts the 180 days within July 1 to June 30 and says IDOE "does not accept, maintain, or validate educational records for students who are homeschooled". The dashboard copy must not imply state validation.

### 6.8 Privacy CI gates (automated evidence)

Added to `.github/workflows/privacy-gates.yml`:

1. **SDK denylist scan** over `apps/game` export output and the `apps/*` bundles. Examples: Firebase Analytics, GA4 `gtag`, Meta Pixel, AppsFlyer, Adjust, Segment, Mixpanel, Amplitude, Hotjar, FullStory.
2. **Child-table schema lint** (no contact, location or DOB columns; see §6.4).
3. **RLS test suite:** cross-household reads and writes must fail for every role.
4. **Consent gate test:** an event insert for an unconsented student fails.
5. **Notice/register drift test:** the vendor list in the notice must equal `vendor-register.md`.
6. **No-shame lint:** banned UI strings and event types (§3.7 criterion 4).
7. **Egress allow-list test** for Edge Functions.
8. `npm audit --omit=dev` at high severity, and Dependabot (the compliance pack's evidence plan).

### 6.9 Compliance file map (all Layer 3; items marked † are built in Layer 2)

```
compliance/
  privacy-notice/v1.md            # §312.4(d)
  direct-notice/v1.md             # §312.4(b)-(c)
  consent-text/v1.md              # §312.5 scopes: core, ai_personalization, research_aggregate
  retention-schedule.md     †     # §312.10
  information-security-program.md # §312.8
  risk-register.md          †
  vendor-register.md        †     # third parties + AI terms
  incident-response.md
  rbac.md                   †
  egress-allowlist.json
  ferpa-design-standard.md        # access/amend/disclosure-log parity; partnership trigger checklist
supabase/migrations/
  0001_core.sql  0002_rls.sql  0003_audit_append_only.sql   (L1)
  0010_attendance.sql 0011_transcripts.sql 0012_ai_proposals.sql (L2)
  0020_consents.sql 0021_deletion.sql 0022_retention_cron.sql 0023_notice_versions.sql (L3)
```

---

## 7. Risks and open questions

| # | Risk or question | Mitigation / owner |
|---|---|---|
| 1 | **The vision's "AI incrementally learns family life, home life, opinions" conflicts with §312.7 minimization in cohort mode.** | Family Lore is parent-curated (§4.4). Free-text capture is opt-in. Founder decision needed. |
| 2 | **"Addictive" design and FTC §5 risk for a cohort.** | §6.6 controls. Reword external materials to "intrinsically motivating". |
| 3 | The daughter's grade and age aren't in the repo. Grade 4 is assumed. | Founder to confirm. Update `standards-in`. |
| 4 | Godot HTML5 on iPhone Safari: performance, audio unlock and storage limits for offline play. | WP1.5 spike in week 1. Keep 3D scope modest. Test on the actual device. |
| 5 | A solo developer carries a large scope. | Layer 1 is deliberately one biome. AI is deferred to L2. The dashboard starts as a single page. |
| 6 | The repo's generated agent docs (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`) are wrong and will mislead coding agents. | WP1.0 rewrites them. |
| 7 | AI vendor contract terms (zero retention, no training) aren't verified. | Get written terms before L3. Fall back to rules-only mode. |
| 8 | Some verifiable parental consent methods cost money per verification. | Budget it in the pilot proposal; payment-card-with-notice is cheapest **[confirm]**. |
| 9 | Accredited-school or IDOE partnerships would trigger FERPA. | Use the `ferpa-design-standard.md` checklist before signing any such partnership. |
| 10 | Families might treat the transcript as "official". | Disclaimer: the parent is the school administrator and issues the transcript; RealmForge provides the evidence. |
| 11 | The audit's funding targets need correcting (IDOE doesn't fund homeschool pilots). | See the pilot proposal. |

---

## 8. Sources (checked 2026-12-01)

- COPPA amended Rule, 90 FR 16918 (Apr 22, 2025): effective 2025-06-23, compliance 2026-04-22. https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule
- 16 CFR Part 312, current text (§312.4, §312.5, §312.6, §312.7, §312.8, §312.10). https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312 and https://www.govinfo.gov/content/pkg/CFR-2026-title16-vol1/xhtml/CFR-2026-title16-vol1-part312.html
- Latham & Watkins summary of the amended COPPA Rule (separate third-party consent; AI training never "integral"; written retention policy). https://www.lw.com/en/insights/ftc-publishes-updates-to-coppa-rule
- Indiana Code 2026, IC 20-33-2 (§§5, 12, 20, 21, 27, 28). https://iga.in.gov/ic/2026/Title_20/Article_33/Chapter_2.pdf
- IDOE Homeschool FAQ (July 1–June 30 window; IDOE doesn't validate homeschool records). https://www.in.gov/doe/files/Homeschool-FAQ-1.pdf; IDOE Knowledge Hub FAQ (Student Pathways contact). https://idoe.atlassian.net/wiki/spaces/IKHTV/pages/382009349/FAQ+Homeschool
- Indiana Code 2026, IC 24-15 (CDPA). https://iga.in.gov/ic/2026/Title_24/Article_15.pdf; Indiana AG CDPA Consumer Bill of Rights. https://www.in.gov/attorneygeneral/files/Indiana-Consumer-Data-Protection_Consumer-Bill-of-Rights_CDPCBOR.pdf
- Indiana Code 2026, IC 24-16 (social media providers, effective 2027-01-01). https://iga.in.gov/ic/2026/Title_24/Article_16.pdf
- Indiana children's-privacy tracker (secondary source; no Indiana ed-tech operator statute found). https://isaaccalvo.com/child-privacy-laws/indiana
- FERPA applicability, 34 CFR §99.1. https://www.ecfr.gov/current/title-34/subtitle-A/part-99
- 2023 IAS correlation guides: Grade 4 Math https://www.in.gov/doe/files/2023-IAS-Correlation-Guide_-Mathematics-Grade-4-.pdf; Grade 4 ELA https://www.in.gov/doe/files/Grade-4-ELA-2023-IAS-CCSS-Correlation-Guide.pdf; Grade 4 Social Studies https://www.in.gov/doe/files/Indiana-Academic-Standards-Grade-4-Social-Studies.pdf; Grade 4 Science codes as listed by a third-party mirror (verify against the IDOE PDF linked at https://www.in.gov/doe/students/indiana-academic-standards/science-and-computer-science) https://www.commonplanner.com/standards/indiana-01e47014/science-grades-k-8/grade-4-47f5fa2c
