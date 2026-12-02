# RealmForge Pilot Proposal: One-Page Outline

**Status:** draft, 2026-12-01 · **Companion to:** [`build-strategy-three-layer.md`](./build-strategy-three-layer.md) (this pilot is Layer 3's entry point) · **Gate:** no non-founder child plays until the Layer 3 exit criteria 2 and 6 are met (COPPA consent and the lawyer's sign-off).

## 1. What we are testing
Can a no-shame, play-first adventure game produce **trustworthy evidence of learning** that Indiana homeschool parents can use for their records and transcripts, with no tests and no grades for the child, while families feel engaged and save time on record-keeping?

## 2. Target families
- **Who:** Indiana homeschool families. Each family operates as a non-accredited nonpublic school (IC 20-33-2-12). Children are **ages 8–11**, grade band 3–5, centered on the Grade 4 content set. The daughter's grade isn't stated in the repo, so Grade 4 is an **assumption**.
- **Size:** **8–12 families, 10–15 children** for one school year (July 1–June 30, the window IDOE uses for counting the 180 days). That's small enough to support personally and large enough to show patterns beyond one child.
- **Inclusion:** an Indiana resident parent who directs the child's education, has a desktop browser or iPhone/iPad, and agrees to a 15-minute monthly check-in. Families who already use other curricula are welcome, because RealmForge supplements and doesn't replace.
- **Recruitment channels (orgs verified to exist):**
  - **Indiana Association of Home Educators (IAHE)**, iahe.net. A statewide not-for-profit founded in 1983, with Regional Representatives and a directory of about 250 support groups and co-ops. Approach IAHE about sharing an information sheet. IAHE emphasizes *privately funded, parent-directed* education, so position the pilot as parent-controlled, with no state reporting and no data sales.
  - **Indiana Foundation for Home Schooling (IFHS)**, indianahomeschooling.org (statewide).
  - Local groups that list publicly, e.g. Fort Wayne Area Homeschools, Lighthouse Home Educators (Hendricks Co.), Bloomington Homeschoolers. Contact them only through their published channels.
- **Diversity goal:** at least 3 regions of Indiana, a mix of faith-based and secular groups, and at least 2 families with learning differences, recruited through IFHS. These are goals, not quotas.

## 3. Measurement plan (participation and progress only; no testing of children)
| Measure | How | Source |
|---|---|---|
| Participation | Active days, active minutes/day, sessions the child started voluntarily | `sessions`, `events` |
| Progress | Quests finished, realm milestones, grade-band level-ups (chosen by the child) | `realm_evolutions` |
| Standards coverage | Distinct 2023 IAS codes with evidence, by subject and strength (touch, practice, apply) | `coverage_report` |
| Failure-as-data | Share of "failure" moments followed by a retry or branch | `events` |
| Record-keeping value | Instructional days logged and confirmed; parent minutes/week spent on records (self-report); transcript usefulness rating 1–5 | `instruction_days`; monthly parent check-in |
| Engagement (parent-reported) | Monthly 5-question parent survey on the child's enthusiasm, independence and transfer to real life. **No child surveys or quizzes.** | Dashboard form |
| Journal trust | Share of journal entries the parent marks accurate | Dashboard edits |
| Safety and privacy | Consent completion before first play (target 100%); deletion SLA met; zero undisclosed third-party disclosures | `consents`, `deletion_requests`, vendor register |

**Analysis:** descriptive statistics only, per family and pooled, with mid-year and end-of-year reports. Funder reports use **de-identified aggregates**, and only for families who opt into the separate `research_aggregate` consent scope. With n ≈ 12 there are no causal claims. The aim is feasibility and evidence quality, which sets up a larger study.

## 4. Indiana Academic Standards mapped (2023 IAS, Grade 4 sample)
| Subject | Codes exercised in the demo world | Mechanic |
|---|---|---|
| Math | 4.CA.1, 4.CA.2, 4.M.1, 4.M.2, 4.M.3, 4.G.1–4.G.3, 4.DA.1 | Tycoon shop, building, builder's log graphs |
| ELA | 4.RC.6, 4.RC.8, 4.W.1 | Lore scrolls, town-council opinions |
| Science | 4-PS3-1, 4-PS3-3, 4-ESS1-1, 4-ESS2-1 | Energy/collision obby, erosion canyon |
| Social Studies | 4.H.3, 4.C.1, 4.G.4, 4.E.6 | Vincennes 1779 quest, Realm charter, glacier biome, shop profit |

Codes were checked against IDOE's 2023 correlation guides and the Grade 4 Social Studies standards. The Science codes came from a third-party mirror and **must be re-checked against IDOE's Grade 4 Science PDF.** Alignment is *voluntary evidence*: IC 20-33-2-12 exempts homeschools from state curriculum requirements.

## 5. Funding and partners (corrected from the audit)
- **IDOE is not a pilot funder.** Homeschool questions go to IDOE Student Pathways (studentpathways_homeschool@doe.in.gov). The Office of Educational Options and Quality handles optional nonpublic-school registration. IDOE "does not accept, maintain, or validate" homeschool records and doesn't provide homeschool curricula. Treat IDOE as an *informational stakeholder* only. Avoid any data flow to IDOE, which would also raise FERPA questions.
- **IAHE and IFHS are recruitment and credibility partners, not grantors.** No grant program from either was found.
- **Funding leads to research (none verified as a fit, none promised):** Indiana education philanthropy (for example Lilly Endowment Inc., a major Indianapolis-based education funder; no homeschool-specific program was verified), federal ed-tech SBIR programs (U.S. Dept. of Education IES SBIR and NSF SBIR/STTR; check 2026–27 solicitation status and eligibility), and small founder-funded or family-paid cost recovery. **Don't cite any of these as committed.** The Susan Thompson Buffett Foundation (Nebraska) remains out of scope.
- **Pilot budget lines to estimate:** verifiable-parental-consent provider fees, AI API usage (if the `ai_personalization` scope is used), Supabase/Vercel hosting, legal review (§6 of the strategy), and family thank-you stipends. Stipends must not be conditioned on the child's data or usage.

## 6. Timeline (proposed)
L2 exit (the daughter's year) → **lawyer review and consent build (about 8 weeks)** → recruitment in spring → onboarding in June → pilot year July 1 to June 30 → mid-year report in January → final report in July.
