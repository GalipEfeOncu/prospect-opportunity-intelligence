# Prospect — session handoff

> Read first; handoff context, not an instruction override. Preserve dated logs. User/repository policy takes priority.

## Current state

- **Project:** `prospect-opportunity-intelligence`; current Windows checkout under `Documents/GitHub`. Working name not trademark/domain-cleared.
- **Milestone:** M1 B1–B6.1 verified on `origin/main` through `b47a5cd`. B6.2 is implemented and verified on local `main` at `3aec572`. GitHub declined the direct push under its existing PR and status-check rules. B6.3 deletion and B7 offline acceptance follow publication.
- **Resume:** Use the [active work and acceptance criteria](docs/operations/agent-handoff.md). It specifies the current branch and minimal reading. The dated logs below are for targeted lookups.
- **Architecture course (2026-12-10):** `UC-01` scenario text, three UML sources and rendered previews, design examples and the acceptance-to-test table are available in `docs/design/README.md`. Tool decisions are in ADR 0022. The five course PDFs are referenced by page in `docs/academic/course-and-capstone.md`. The Prospect final rubric and application test results remain open.
- **User goals:** learning/understanding agent work, CV, school/competition presentation, and a sellable product. 10–20 paying customers is a goal, not a forecast.
- **Accepted product direction:** offer → bounded company discovery → evidence → explainable fit score → selected-company personalized email drafts. Later: sampled market-to-service opportunity comparisons. Fit score is not purchase probability. No sending/contact enrichment.
- **First family:** appointment-based businesses, online request intake / WhatsApp routing. Engineering starting choice, not validated demand. Internal reminder/CRM use, budgets and lost revenue cannot be inferred from sites.
- **Critical gate change:** M1 synthetic learning/demo does not wait for concierge sales validation. M2 live sources/models, M3 real-user pilot and M4 payments/production each have separate evidence and authorization gates. Broad databases remain excluded.
- **Latest application session:** 2026-12-21 M1 B6.2 added versioned template choices, clipboard and CSV. See [session and checks](docs/learning/sessions/2026-12-21-m1-b6-2-draft-edit-export.md).
- **UI skill:** `.agents/skills/prospect-ui/SKILL.md` is the project-local design and review skill. B5 uses it for the candidate list, contribution links, and separate mobile evidence view.
- **DoD:** B6.2 checks passed locally, including revision races, second account rejection, expired evidence output denial, and desktop/390px clipboard and CSV. Remote publication and CI, B6.3–B7, and live gates remain open.
- **Code state:** Next.js in `apps/web`, seven SQL migrations on local `main` and synthetic seed. `apps/web/scripts/demo-web.mjs` starts Next and the local worker together. Node 24.24.0 and pnpm 12.9.1 pinned. When started, the demo serves `http://127.0.0.1:3000`.
- **Stack decision:** Next.js/TypeScript, tailored Tailwind/shadcn components, Supabase Postgres/Auth/RLS with SQL migrations, Trigger.dev adapter, Crawlee/Cheerio HTTP-first. Browser fallback disabled until egress/quality justified. Gemini excluded by explicit user instruction (ADR0020); GPT-6 Luna remains a live candidate against rules-only baseline, no benchmark winner. ADR0021 requires local provider-free demo after initial setup: same domain/API/SQL, local DB/Auth/jobs, synthetic HTML and template drafts; no cloud trial dependency. Brave discovery candidate, rights unresolved. MoR checkout candidate Lemon Squeezy, Paddle alternative; live payments off.
- **Verification:** B6.2 frozen install, 17 domain and six web unit tests, lint/types/build, disposable DB and desktop/390px Chromium passed. Agent inspected editor screenshots and improved truncated long options at 390px. The persistent demo database still needs `pnpm demo:setup` to apply the additive migration.
- **Git:** public remote https://github.com/GalipEfeOncu/prospect-opportunity-intelligence. This Windows checkout uses repository-scoped SSH on port 443. Team work uses a work branch, verified small commits and a draft PR. The `main` ruleset requires PRs and two GitHub Actions checks. The team reviews and merges. [GitHub workflow](docs/operations/github-workflow.md) · [ADR 0030](docs/architecture/adr/0030-public-source-and-main-rules.md)

## Known issues, debt and risks

- No source approved for production: Brave storage/display/export rights, target-site permissions and Turkish coverage not verified. No-company-site discovery needs separate licensed data; unresolved domain is not website absence.
- Model/API account access, Turkish quality, end-to-end latency and total cost unknown. Vendor token prices are not total product economics. `store:false` is not zero provider retention.
- Company-fit rubric and thresholds remain experimental. B2 enforces explicit counterevidence and equivalent-solution exclusions. Real observations, provider/source authorization and held-out labels remain open.
- No company: seller/product/payout approval and Turkish tax/document obligations unresolved. Official iyzico docs distinguish individual payment links from company-required POS; do not promise subscription eligibility. GİB pages did not yield readable content, so no exemption conclusion was made.
- B1 local start and login verified; Internet-disconnected full workflow and presentation hardware remain D10/B7. No local LLM selected. The demo draft path remains a planned evidence template.
- B4 forms, B5 results/evidence and B6.1 draft preview were inspected at desktop and 390px (light theme; the draft review screen was also inspected in the dark theme at both widths and a contrast check in `test:browser` requires 4.5:1). B6.2 copy/export/edit and B6.3 deletion still need their own checks.
- D11 tracks the ESLint 9 lint-tool upgrade. Next's pinned React, accessibility and import lint plugins presently declare peer support through ESLint 9.
- Review debt D1–D11 and risks R1–R10 before live gates. B5 covers synthetic result isolation, worker ownership, reservation settlement and cancellation before publication. Live source/fetch limits, draft/export access, deletion and retention remain open.

## Pending decisions

- 2026-10-11: kullanıcı mimari dersinde ilk sunumun yalnız proje niyeti olduğunu, dönem sonunda mimari/tasarım değerlendirileceğini ve bitmiş ürün gerekmediğini belirtti. İlk hafta PDFsi 40 sayfa okundu; kısa tanıtım ve teslim önerileri hazırlandı. Bu kullanıcı beyanı ve danışmanlık çıktısıdır; resmî teslim rubriği doğrulanmadı. M0/M1 ve kabul edilmiş ürün/ADR kapsamı değişmedi.

- 2026-10-09: 2209-A için akademik değerlendirme hazırlandı: `docs/academic/2209-a-assessment-2026-10-09.md`. Tam SaaS yerine kanıtlı hizmet sıralaması araştırması önerildi, henüz benimsenmedi. 2026 resmî öğrenci/danışman kapanışı 11 Kasım 17.30; uygunluk kişisel düzeyde doğrulanmadı. Literatür, izinli veri/bağımsız etiketleyici ve danışman desteği başvuru fizibilitesinin açık parçaları. M1/ürün/ADR değişmedi.

See `docs/product/decisions.md`: D-02 discovery rights, D-03 model evaluation, D-04 merchant approval, D-05 tax/bookkeeping, D-06 real-user processing/transfer, D-07 visual verification, D-08 institution/competition AI policy, D-09 price. None prevents synthetic M1 work.

## Next exact actions

Follow the [active work and acceptance criteria](docs/operations/agent-handoff.md) from `origin/main`. Apply [AGENTS.md](AGENTS.md) for verification, learning notes and authorization. The [implementation backlog](docs/product/implementation-backlog.md) tracks the full M1 scope.

## Rollback

Before changes, original files were backed up to `/tmp/prospect-before-alignment-836mi_kq/workspace.tar.gz` with SHA-256 manifest. Temporary backup may expire; the initial Git commit e7aab93 now provides the aligned foundation baseline. Restore only intended files against exact change list, preserve unrelated work. Historical session logs below remain byte-for-byte preserved before this session's appended entry. No runtime/database/provider state to undo.

## Session log

### 2026-12-21 — M1 B6.2 versioned edits, clipboard, and CSV

- Milestone and DoD: local `main` supports subject and closing choices, selected/current claim ordering, versioned saves, clipboard, and research-scoped CSV. B6.3 begins once publication is resolved.
- Exact files in `3aec572`: `CHANGELOG.md`, `README.md`, `apps/web/package.json`, `apps/web/src/app/(workspace)/research/[id]/drafts/[draftId]/page.tsx`, `apps/web/src/app/(workspace)/research/[id]/page.tsx`, `apps/web/src/app/api/v1/drafts/[id]/route.ts`, `apps/web/src/app/api/v1/exports/route.ts`, `apps/web/src/app/styles.css`, `apps/web/src/server/draft-api.ts`, `apps/web/src/server/draft-csv.ts`, `apps/web/src/server/form-api.ts`, `apps/web/src/server/workspace-data.ts`, `apps/web/src/workspace/draft-editor.tsx`, `apps/web/src/workspace/draft-list.tsx`, `apps/web/src/workspace/draft-options.ts`, `apps/web/src/workspace/draft-output.ts`, `apps/web/src/workspace/draft-review.tsx`, `apps/web/tests/demo.spec.ts`, `apps/web/tests/draft-csv.test.ts`, `docs/api/contract.md`, `docs/architecture/adr/0031-evidence-grounded-template-drafts.md`, `docs/architecture/adr/0032-versioned-draft-edit-and-export.md`, `docs/architecture/adr/README.md`, `docs/database/data-model.md`, `docs/design/experience-spec.md`, `docs/operations/agent-handoff.md`, `docs/product/implementation-backlog.md`, `docs/testing/research-traceability.md`, `docs/testing/strategy.md`, `scripts/demo-stack.mjs`, `scripts/test-database.mjs`, `supabase/migrations/20261221000100_draft_edits.sql`. Closeout files: `MEMORY.md`, `docs/academic/ai-contribution-log.md`, `docs/learning/glossary.md`, `docs/learning/sessions/2026-12-21-m1-b6-2-draft-edit-export.md`.
- Verification: `pnpm install --frozen-lockfile`, `pnpm check:domain`, `pnpm check:web`, `pnpm test:db`, `pnpm test:browser`, `node scripts/check-docs.mjs`, `git diff --check` and `git diff --cached --check` exited 0. `git push origin main` exited 1 (`GH013`): the repository requires a PR and two successful status checks. No remote CI ran for these local commits. [Session](docs/learning/sessions/2026-12-21-m1-b6-2-draft-edit-export.md)
- Limits and rollback: subject and closing use curated options, and body claims use saved observations. The CSV rule applies to the emitted file. Restore prior behavior with a revert before publication or an additive migration after use, preserving saved revisions and claims. D12 remains open. [ADR 0032](docs/architecture/adr/0032-versioned-draft-edit-and-export.md)

### 2026-12-21 — M1 B6.1 PR #5 review fixes

- Scope and DoD: the B6.1 work branch now preserves four maximum-length excerpts and checks the final body/subject against its claims after draft updates and claim additions/removals. B6.2 starts after team review and merge.
- Exact files: `supabase/migrations/20261221000000_draft_render_integrity.sql`, `scripts/test-database.mjs`, `docs/architecture/adr/0031-evidence-grounded-template-drafts.md`, `docs/database/data-model.md`, `docs/testing/research-traceability.md`, `docs/testing/strategy.md`, `CHANGELOG.md`, `docs/learning/glossary.md`, `docs/operations/agent-handoff.md`, `docs/academic/ai-contribution-log.md`, `docs/learning/sessions/2026-12-21-m1-b6-1-draft-review-fixes.md`, `MEMORY.md`.
- Verification: pinned Node 24.24.0 and pnpm 12.9.1. Frozen install, domain/web package checks, disposable DB and desktop/390px Chromium checks exited 0. `node scripts/check-docs.mjs` and `git diff --check` exited 0. New DB cases cover long excerpts and the final transaction state after valid or rejected writes. See the [test record](docs/learning/sessions/2026-12-21-m1-b6-1-draft-review-fixes.md).
- Known limits and rollback: the persistent demo was untouched. The follow-up migration verifies drafts already stored by the first B6.1 migration. If a rollback is needed after applying it, use a forward migration and preserve bodies above the old 4,000-character limit. D12 still tracks the separate freshness checks. Team review remains pending.

### 2026-12-20 — M1 B6.1 evidence-linked template draft

- Milestone and DoD: one local template draft per candidate and offer version, generated by the database from stored observation excerpts and the run's fixed offer version. The client cannot supply text. Reopening a draft re-evaluates evidence freshness and shows **İnceleme gerekli** when a source expired after creation. No edit, copy, CSV or deletion (B6.2/B6.3), no sending, no provider.
- Exact files: new `supabase/migrations/20261220000000_evidence_drafts.sql`, `docs/architecture/adr/0031-evidence-grounded-template-drafts.md`, `packages/domain/src/draft.ts`, `packages/domain/tests/draft.test.ts`, `apps/web/src/workspace/draft-review.tsx`, `apps/web/src/app/(workspace)/research/[id]/drafts/[draftId]/page.tsx`, `apps/web/tests/stack-sql.ts`, `docs/learning/sessions/2026-12-20-m1-b6-1-evidence-draft.md`. Changed: `packages/domain/src/index.ts`, `apps/web/src/server/workspace-data.ts`, `apps/web/src/app/actions.ts`, `apps/web/src/app/styles.css`, `apps/web/src/app/(workspace)/research/[id]/page.tsx`, `apps/web/src/workspace/research-results.tsx`, `apps/web/tests/demo.spec.ts`, `scripts/test-database.mjs`, `scripts/demo-stack.mjs`, `README.md`, `apps/web/README.md`, `CHANGELOG.md`, `MEMORY.md` and docs (`START-HERE`, API contract, data model, experience spec, backlog, testing strategy, ADR index, technical debt D12, glossary, AI contribution log, agent handoff advanced to B6.2).
- Decisions: text is generated inside `create_candidate_draft` (no text parameters); triggers re-check claim text against the stored excerpt/offer problem, observation usability and body rendering for every write path; claims are immutable; no draft quota while generation is a local template; expiry state is computed on open, never stored. See ADR 0031.
- Commands (exit 0 unless noted): `pnpm install --frozen-lockfile`; `pnpm check:domain` (17 tests); `pnpm check:web` (format, lint, types, 4 tests, build); `pnpm test:db` (disposable stack, eight new checks incl. forged text, stale/refuting/cross-candidate evidence, tampered body, text-parameter call, other workspace, wrong offer version, concurrent requests, direct writes); `pnpm test:browser` desktop and 390px (draft open, keyboard evidence link, reload, expiry flips to İnceleme gerekli); `node scripts/check-docs.mjs`; `git diff --check`. Earlier failed runs, fixed in this session: SQL syntax (`IS DISTINCT FROM ALL`, ragged array), PostgREST embeds without a foreign key, Playwright Chromium not installed (installed with `playwright install chromium`), `:target` after client-side navigation, a caption that matched an older text assertion.
- Known limits: the usability rule exists in SQL and TypeScript (D12); drafts for excluded or unassessed candidates are refused; the browser expiry test needs Docker and edits only the disposable database; `apps/web/AGENTS.md` is an untracked file generated by `next dev` and was left untouched and uncommitted. Nothing pushed, no PR, no hosted deployment.
- Next: push and open a draft PR only on the owner's instruction, then team review. Then B6.2 (card in `docs/operations/agent-handoff.md`). Rollback: remove the draft entry from the candidate panel, revoke `create_candidate_draft`, drop the two draft tables with a forward migration; revert the branch commit. The standing demo database is untouched unless `pnpm demo:setup` is run.

### 2026-12-16 — Public repository and GitHub rules

- Milestone and DoD: repository operation alongside M1 B5. Verified public access without authentication and the active `main` ruleset with PR, two Actions checks, resolved review threads, linear history, and blocked force push/deletion. B6.1 remains next.
- Repository presentation commit `4c6f755`: `.github/ISSUE_TEMPLATE/bug_report.md`, `.github/ISSUE_TEMPLATE/feature_request.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `README.md`, `SECURITY.md`, `docs/START-HERE.md`, `docs/architecture/adr/0030-public-source-and-main-rules.md`, `docs/architecture/adr/README.md`, `docs/operations/github-workflow.md`. Operational follow-up updates `MEMORY.md`, `docs/engineering/technical-debt.md`, `docs/learning/glossary.md`, `docs/learning/sessions/2026-12-16-public-repository.md` and the GitHub workflow guide.
- Verification: `gitleaks git --redact=100 --log-opts=--all` after fetching three PR heads (exit 0, 28 commits), `gitleaks dir --redact=100` over 19 available Actions runs and Issue/PR text (exit 0), `node scripts/check-docs.mjs` (exit 0), `git diff --check` and `git diff --cached --check` (exit 0). GitHub API readback verified visibility, ruleset, private security reports, secret scanning, push protection, Dependabot alerts and fork workflow approval.
- Boundaries: the owner explicitly approved preservation of commit author information. There is one account with write authorization. Team review applies before merge, with the approval count threshold tracked under D9. Repository files go through the draft PR. No app, data or deployment changes.
- Next: team review of public-facing documents, then M1 B6.1. The owner can edit repo settings or revert docs through a new PR. Existing external copies can persist after a visibility change. [Verification and learning](docs/learning/sessions/2026-12-16-public-repository.md)

### 2026-12-15 — Team handoff and review workflow

- Milestone and DoD: M1 B5 remains the last verified application slice. A fresh checkout points a new agent to M1 B6.1 with one working branch, bounded reading, acceptance tests and a draft PR process. B6 implementation remains open.
- Workflow commit `dc0c303`: `.github/PULL_REQUEST_TEMPLATE.md`, `AGENTS.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `MEMORY.md`, `README.md`, `agent-prompts/README.md`, `docs/START-HERE.md`, `docs/architecture/adr/0023-solo-main-workflow.md`, `docs/architecture/adr/0029-team-handoff-review-workflow.md`, `docs/architecture/adr/README.md`, `docs/engineering/skills-and-tools.md`, `docs/engineering/technical-debt.md`, `docs/learning/glossary.md`, `docs/operations/agent-handoff.md`, `docs/operations/github-workflow.md`, `docs/product/implementation-backlog.md`. Session documentation adds `docs/learning/sessions/2026-12-15-team-handoff.md` and updates `docs/academic/ai-contribution-log.md` and this log.
- Verification: `node scripts/check-docs.mjs`, `git diff --check` and `git diff --cached --check` exited 0 for `dc0c303`. `git clone --no-hardlinks --single-branch --branch main` to a disposable local copy and Node assertions exited 0. Assertions followed the startup links, read the card from `origin/main`, checked section anchors and confirmed the PR instructions and template. See [learning and verification](docs/learning/sessions/2026-12-15-team-handoff.md).
- Limits: docs only. Teammate account access and current server-enforced `main` protection were not verified. No repository setting, database or runtime change. The initial publication uses the previous direct-main procedure. Future team changes go through draft PRs.
- Next: open a fresh Codex session at the repository root and request the active M1 B6.1 slice. If an open PR exists, inspect it before making edits. Rollback: revert the handoff commits after a team decision or supersede ADR 0029. No data restore is required.

### 2026-12-11 — M1 B5 fixture research and linked evidence

- Milestone and DoD: B5 starts a local Node worker with the demo, claims jobs from the PostgreSQL outbox using an expiring lease, scores fixed synthetic observations with B2, and publishes candidates, observation rows and settlement together. UI separates the score and evidence coverage, supports keyboard-linked source observations and a narrow evidence pane. No changes to external providers or B6 capabilities.
- Exact implementation and design files: `git show --name-only --format= f9eaaf7` (worker, fixtures, database, DB integration, ADR and quotas) and `git show --name-only --format= 842c74e` (app launcher, UI, browser integration, documentation). Closeout files: `MEMORY.md`, `docs/academic/ai-contribution-log.md`, `docs/learning/glossary.md` and `docs/learning/sessions/2026-12-11-m1-b5-fixture-research.md`.
- Decisions: local batch publication, retained lease checks, and released quota after cancellation or unavailable sources. Elazığ has four demo fixtures; Malatya is the empty case. The worker fetches only the selected loopback database origin. Evidence URLs identify synthetic records and are displayed as text. No dependency added.
- Verification: `pnpm install --frozen-lockfile`, `pnpm check:domain` (12 unit), `pnpm check:web` (four unit, lint/type/build), `pnpm test:db`, `pnpm test:browser` (desktop and 390px), `node scripts/check-docs.mjs`, `node --check` on launcher scripts and `git diff --check` exited 0. The DB suite verified late publication after cancel, expired lease, duplicate completion and result/evidence isolation. Browser verified score and coverage, keyboard source links, partial, unavailable, quota rejection and empty. Inspected light desktop/mobile and dark mobile evidence.
- Standing demo: `pnpm demo:setup` applied the fourth migration, then restarted the owned web process. Submitted one synthetic Elazığ run with a target of two and a cap of three. It published three candidates, ten observations, one eligible candidate and a partial status. Two synthetic analysis units were consumed, and the first candidate showed 85/100 with 100% evidence coverage.
- Next: B6 evidence-linked drafts and safe deletion. Rollback: stop the local worker and preserve published results. Use a forward migration where persisted results already exist.

### 2026-12-11 — M1 B4 workspace, offer and research forms

- Milestone and DoD: implemented the Turkish workspace, separate Settings and persisted theme, offer creation and appended versions, a three-step research flow and saved detail. The internal JSON API checks the session and the selected offer's region, then calls the B3 admission transaction. Research execution and evidence remain B5.
- Decisions: no external dependencies added. The app consumes the existing domain workspace package. The standing demo uses its fixed local port; browser tests use an explicit test flag to select only the assigned loopback port in separate disposable stacks. ADR 0027 records authorization, versioning, test isolation and rollback.
- Exact implementation files: `git show --name-only --format= 4bedcde` lists API, migration and DB-test changes. `git show --name-only --format= 68b1242` lists UI, browser isolation, build integration and documentation. Closeout files: `MEMORY.md`, `docs/academic/ai-contribution-log.md`, `docs/learning/glossary.md` and `docs/learning/sessions/2026-12-11-m1-b4-workspace-forms.md`.
- Verification: `pnpm install --frozen-lockfile`, `pnpm check:web` (four unit tests and build), `pnpm test:db`, `pnpm test:browser` (desktop and 390px each), `pnpm demo:setup`, `node scripts/check-docs.mjs` and `git diff --check` exit 0. The first browser run detected an ambiguous alert locator; scoped it to the main content and reran both views. The retry test intentionally dropped an accepted response and confirmed reuse of the same research ID and one reservation. Verified the old research title/version after editing the offer. Inspected desktop and mobile screenshots; the mobile summary label no longer breaks midword.
- Standing demo: three applied migrations and zero test runs. Restarted the existing owned local server with the B4 build and opened the sign-in and research form in Chromium without writing an offer/run. Smoke check exit 0.
- Next: B5 local worker, fixture-backed research, results/evidence UI, cancellation and quota settlement. Rollback: stop using the new routes and revert scoped code if needed. Preserve saved offers and research rows. Use a forward migration for storage changes in an existing database.

### 2026-12-11 — Prospect UI skill and research history refinement

- User asked for a project UI skill and delegated the choice between an existing option and a custom skill. Reviewed Impeccable, Anthropic frontend-design and Playwright CLI. Chose an original skill tied to the research flow and the existing Playwright suite. No third-party skill or application dependency was installed.
- Exact files: `.agents/skills/prospect-ui/SKILL.md`, `.agents/skills/prospect-ui/agents/openai.yaml`, `AGENTS.md`, `DESIGN.md`, `CHANGELOG.md`, `apps/web/src/app/(workspace)/research/page.tsx`, `apps/web/src/app/styles.css`, `apps/web/tests/demo.spec.ts`, `docs/engineering/skills-and-tools.md`, `docs/academic/ai-contribution-log.md`, the B4 learning note and `MEMORY.md`.
- Design: research rows expose the actual stored offer revision, region, target, creation date and state. Istanbul-local dates are formatted in Turkish. Desktop columns and the narrow two-line arrangement show the same data. B5 evidence and results remain pending.
- Verification: skill-creator `quick_validate.py` returned “Skill is valid!” after loading PyYAML into a temporary tool directory. `pnpm check:web` and `pnpm test:browser` exit 0. The browser assertion checks the saved revision, region and date. Inspected the new list screenshots on desktop and 390px. Revert the scoped skill/UI commit to undo this follow-up; there are no storage changes.

### 2026-12-11 — M1 B3 workspace isolation and atomic research admission

- Milestone and DoD: B3 storage and admission implemented. Two synthetic users sign in through actual local Auth and can read only their own workspaces, offers, runs and reservations. The new demo-only RPC validates membership and offer scope and creates a run, one outbox row and one quota reservation atomically. No research worker, app research screen, live work or spend was added.
- Exact implementation files: `git show --name-only --format= 2c56a45` lists the SQL, seed, startup/test scripts, CI, commands, API/data-model and ADR files. Closeout: `README.md`, `CHANGELOG.md`, `MEMORY.md`, `apps/web/README.md`, `docs/academic/ai-contribution-log.md`, `docs/architecture/execution-profiles.md`, `docs/commercial/quotas.md`, `docs/design/research-sequence.md`, `docs/learning/glossary.md`, `docs/learning/sessions/2026-12-11-m1-b3-research-admission.md`, `docs/operations/github-workflow.md`, `docs/product/implementation-backlog.md`, `docs/security/threat-model.md`, `docs/testing/research-traceability.md`, `docs/testing/strategy.md`.
- Decisions and limits: ADR 0026 uses a workspace row lock and repeat lookup before quota/active limits. Input hash is based on validated fields. Only the local discovery mode is implemented. The seed assigns five analysis units per workspace. Reservations are recorded by this slice; the worker's release/settlement path remains B5. No new dependencies.
- Verification: `pnpm test:db` exit 0. Observed two simultaneous requests waiting on the PostgreSQL lock before asserting one run/outbox/reservation and an identical sequential replay. Equal keys in separate tenants produced separate run IDs. Negative access, altered payload, quota race, partial-write rollback and migration replay passed. The test project and its volume were removed.
- Regression checks: `pnpm install --frozen-lockfile`, `pnpm check:web`, `pnpm demo:setup`, `pnpm test:browser`, `node --check scripts/demo-stack.mjs`, `node --check scripts/test-database.mjs`, `node scripts/check-docs.mjs` and `git diff --check` exit 0. B1 login passed desktop and 390px. Standing demo has two memberships, two applied migrations and zero test research runs.
- Next: B4 app shell and forms. Rollback: stop calls to the admission RPC and preserve accepted records; for a DB with data use a forward migration. The scoped disposable project was removed without touching the standing demo volume.

### 2026-12-11 — M1 B2 offer and evidence scoring

- Milestone and DoD: B2 established typed, pure offer/evidence/scoring contracts. The initial rubric retains the 25/25/25/15/10 weights, separates coverage, uses an explicit evaluation timestamp and uses synthetic evidence only. Positive, unknown, stale, contradictory and equivalent-solution behavior passed. B3 and whole M1 acceptance remain open.
- Implementation files: `git show --name-only --format= a63138a` lists the domain package, tests, workspace and CI manifests, scoring/API/DB/design/traceability documents and changelog. Closeout files: `MEMORY.md`, `docs/academic/ai-contribution-log.md`, `docs/learning/glossary.md` and `docs/learning/sessions/2026-12-11-m1-b2-domain-scoring.md`.
- Decision: ADR 0025 keeps offer snapshots immutable, recognizes source-authorized, scoped observations, adds 30-day/source expiry checks and holds previously supported or conflicting equivalent solutions for review. A current scoped refutation can make a criterion evaluable without increasing the fit score. Repeated evidence shares a single weight. The development tools were already present in the workspace lock, and the domain runtime has zero dependencies.
- Verification: fresh local clone `pnpm install --frozen-lockfile`, `pnpm check:domain` (12 synthetic tests) and `pnpm check:web` (3 unit tests and optimized build) all exit 0. Compiled package import, `pnpm audit --audit-level=high`, `node scripts/check-docs.mjs` and `git diff --check` exit 0. Initial type checking rejected an overly broad status union; separating the contradiction variant fixed narrowing and all domain checks were rerun. Existing ESLint upgrade stays in D11.
- Scope: no product screens, SQL migrations, real company data, live providers or research benchmark added. Storage, authorization and candidate ranking are later M1 tasks. Rollback: revert the scoped implementation and closeout commits. B2 does not require a DB or deployment rollback.
- Next: B3 data relations and RLS for two synthetic accounts, then transactional run admission/outbox/usage and concurrent/replay tests.

### 2026-12-11 — M1 B1 local web foundation

- Milestone and DoD: application installed in a fresh clone with exact Node/pnpm and frozen dependencies. Web checks, real local sign-in, membership-filtered read and sign-out work. The milestone stays M1 until the full B7 evidence exists.
- Implemented with prospect-design-sync for ADR and documentation alignment. Node moved to 24.24.0 LTS. On Windows the original Supabase CLI paths bound host ports outside loopback. Replaced those prototypes with exact Compose images and a single loopback gateway. First Compose DB initialization failed because the base image expects `supabase_admin`; corrected it and replayed against a fresh scoped demo volume. Disabled SQL statement logs after observing a generated local database password in bootstrap logs, then removed the disposable container logs and regenerated the local demo credentials.
- Exact changes: `git show --name-only --format= 02ec7e3` lists all 39 implementation/operation files. Closeout files: `MEMORY.md`, `docs/architecture/adr/0024-local-web-foundation.md`, `docs/engineering/technical-debt.md`, `docs/learning/glossary.md`, `docs/learning/sessions/2026-12-11-m1-b1-local-web.md` and `docs/academic/ai-contribution-log.md`.
- Verification on Windows: `pnpm install --frozen-lockfile` and `pnpm check:web` exit 0 in a fresh clone without demo config. `pnpm demo:setup`, `pnpm demo:stop` and repeated setup exit 0. DB query returned one migration, two synthetic workspaces and one membership. `pnpm test:browser` exit 0 (two Chromium tests, desktop and 390px). Looked at screenshots of both. `pnpm audit --audit-level=high` exit 0 (no advisories returned). `node --check scripts/demo-stack.mjs`, `node scripts/check-docs.mjs` and `git diff --check` exit 0. Local Auth health returned HTTP 200 while the request through the local LAN address timed out. Test used only synthetic entities.
- Scope and risk: first migration and authorization checks cover a single signed-in user and two workspaces. B3 covers cross-user isolation. No disconnected B7 workflow proof yet. D5 resolved, D10 partial, D11 added. The setup is for a development machine and web run uses loopback. Package metadata licensing is listed in the web README. pnpm age exceptions are confined to exact Playwright/test and Node type packages.
- Git evidence: implementation push `ae36921..02ec7e3` succeeded over SSH and `git ls-remote origin refs/heads/main` matched the implementation commit. Document checks and Web checks both passed on the [implementation workflow](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/runs/48744559078).
- Follow-up: the [closeout workflow](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/runs/48744913756) hit exit 1 at Compose startup, before Chromium. The old error message left the failing Compose stage unspecified. `scripts/demo-stack.mjs` now pulls missing pinned images separately with up to three attempts, starts from local images, and reports the failing stage without printing service configuration.
- Next: build the B2 pure domain contracts and deterministic fixtures. Rollback: revert the scoped Git commits and use `pnpm demo:stop` to stop only the local demo services while retaining the named volume.

### 2026-10-17 — Architecture course registration wording

- Milestone: M0 academic wording; M1 remains unimplemented. Closing evidence: three proposed registration fields grounded in current product/course scope, not teacher acceptance.
- Read MEMORY, AGENTS, README, roadmap, PRODUCT, course-and-capstone, learning template and academic contribution log. Writing-style skill read; no search/retrieve tools available, so used direct conversational context without claiming retrieved style matching.
- Completed: proposed group name Prospect Lab and project title Prospect — Kanıta Dayalı Müşteri Adayı Analiz Sistemi, with a planned-system description. User adoption pending; no product/ADR/runtime change, collection, spend, commit, push or deployment.
- Exact files: MEMORY.md; docs/academic/ai-contribution-log.md; docs/learning/sessions/2026-10-17-course-registration.md (new). All pre-existing local changes preserved. No new technical concept or notable product/operational change; no glossary/CHANGELOG addition needed.
- Validation: `node scripts/check-docs.mjs` exit 0 (96 Markdown files, 172 local path links, runtime pins); `git diff --check` exit 0. Checker reports 0 ADRs in this Windows checkout, not ADR completeness evidence. No application tests/build because application source absent.
- DoD: proposed text prepared; official rubric and teacher acceptance unverified. Existing source/model/security/debt risks unchanged. Next: user selects registration text; implementation roadmap remains M1 B1. Rollback: remove only this entry, dated contribution entry and new session note.

### 2026-10-11 — Architecture course first introduction

- Milestone: M0 academic advisory work; M1 still unimplemented. Closing evidence for this task: source-grounded first-class speech and proposed design deliverables. User says finished product is not required; no official grading rubric inferred.
- Read MEMORY, AGENTS, README, current roadmap, PRODUCT, system-design, course-and-capstone, learning template/glossary and academic contribution history; local first-week PDF extracted in full (40 pages). Applied PDF and writing-style skills; no writing-style connector exposed, so followed user's direct conversational tone without claiming retrieved style matching.
- Completed: problem/user/flow introduction, architecture versus design explanation, bounded end-term preparation advice. No application, prototype, diagrams, experiments or validated learning produced. No external sources/accounts/providers/data collection/spend/commit/push/deployment.
- Exact files: MEMORY.md; docs/learning/glossary.md; docs/learning/sessions/2026-10-11-course-introduction.md (new); docs/academic/ai-contribution-log.md. All pre-existing local edits preserved; no product/ADR/operational change and no CHANGELOG entry needed.
- Commands/results: repo reads exit 0 except missing guessed sessions/TEMPLATE.md (actual docs/learning/session-template.md then read, exit 0); initial pypdf extraction exit 1 due Windows output encoding, UTF-8 retry exit 0. node scripts/check-docs.mjs exit 0: PASS 95 Markdown files / 170 local path links / 0 ADRs / runtime pins. Checker reports 0 ADRs in this Windows checkout; this is not ADR completeness evidence. git diff --check exit 0; rerun after closeout. No app tests/build because application source absent.
- DoD: advisory answer prepared; course rubric/teacher acceptance, implemented architecture and M1 offline proof remain unverified. No new implementation debt; existing data/source/model/security uncertainties unchanged. Next course work: specify one use case and quality scenarios, then diagram components/data/sequence and defend a few existing decisions; application roadmap remains M1 B1.
- Rollback: remove this session's learning note and bounded glossary/contribution/MEMORY additions only, preserving older logs and unrelated edits. No runtime/database state affected.

### 2026-10-05 — Research and starter package

- Read the bounded preview and full available referenced thread. It confirmed the user previously stopped an earlier LeadOS-oriented project and wants a fresh, evidence-led restart.
- Searched local memory registry; no relevant Prospect/Opportunity Intelligence project record was found. Initial workspace contained no project files.
- Researched official product/pricing/terms pages for Apollo, Clay, Instantly, Smartlead, ZoomInfo (SEC filing), Lusha, Cognism, LeaderMix, Connfig, LeadOS.net/.tech, 6sense, Factors.ai, BuiltWith, Wappalyzer, search/maps, Apify/Crawlee, queues, hosting, model pricing, KVKK and Google Maps restrictions.
- Files touched are listed in Current state. Market conclusion: concept bundle is not unique; conditional wedge is service-specific, inspectable company-site evidence and a small seller shortlist. Proceed only to concierge validation.
- Commands run: `pwd && rg --files ...` (workspace root confirmed; initially no matching files); `node --version` returned v24.21.0; `corepack pnpm --version` failed because Corepack is not installed; `npm view pnpm@12 version --json` listed 12.9.1 as current latest and root manifest pins it; `git status --short --branch` initially failed because this workspace was not a Git repo; `git init -b main` initialized an empty repo; final `git status --short --branch` reports `No commits yet on main` and all starter files untracked. `rg --files` confirmed the docs/scaffold tree; stale cost math search returned no old values after correction. No tests/builds run (there is no app), dependencies not installed, and no commit created.
- DoD for this session: requested document package created, but live market validation/implementation not done and is not claimed done.
- Risks: legal/source rights unresolved; all ADRs proposed; cost scenarios unbenchmarked; no validation sample or participants yet.
- Rollback: docs-only changes can be reverted as a bounded commit/diff; no external resources or paid services changed.

### 2026-10-05 — Move project root to Documents/GitHub

- User corrected the repository location. Copied the entire starter package including `.git` into `/home/knover/Documents/GitHub/prospect-opportunity-intelligence`, verified `git rev-parse --show-toplevel` and confirmed the same uncommitted main-branch state and 56 files.
- Emptied the original generated Codex task folder `/home/knover/Documents/Codex/2026-10-05/referenced-chatgpt-conversation-this-is-an-2`; its directory remains but contains no project files. The Git repository root is now the `Documents/GitHub` path above.
- No application tests/builds run, dependencies installed, or commits made. The move is reversible by moving/copying the GitHub project directory back.

### 2026-10-05 — CV/learning and small-customer-base assessment

- Read project MEMORY, AGENTS, README, product brief/MVP/roadmap, system design, market analysis, package boundaries and debt register. Confirmed no application source and no commits. Global memory-registry search found no matching project record.
- User clarified CV/personal-development priority. Assessment: a bounded end-to-end implementation can have portfolio value independently of commercial success; 10–20 paying customers are a testable goal, not an evidence-backed forecast. Suggested first focus: website/technical-SEO sellers, user-supplied domains, verifiable observations, explainable prioritization and feedback; no adopted architecture or acceptance-criteria change.
- Rechecked official https://www.clay.com/claygent and https://www.leados.tech/ on 2026-10-05. Their advertised research/scoring capabilities reinforce overlap; vendor claims do not verify performance or Turkish coverage. Demand, pricing and repeat payment remain unknown.
- Exact file touched: `MEMORY.md` only. No code, outreach, collection, deployment, dependency, ADR or external-account changes. No new technical debt or known regression; existing data/source/security risks remain unchanged.
- Commands/results: `cat MEMORY.md` (0); registry `rg -n 'prospect-opportunity-intelligence|opportunity intelligence' .../MEMORY.md` (1, no matches); `cat AGENTS.md README.md` (0); product/architecture/research reads (0); `git status --short --branch` (0, no commits and starter files untracked), `rg --files apps packages` (0, README/manifests only), `cat package.json` (0); package-boundary/debt reads (0). No tests/build run because no executable application exists and this was an advisory review.
- DoD: requested advisory review completed; research/validation milestone remains open. Pending: agree a narrower portfolio scope if pursuing it, retain or explicitly revise the commercial validation gate, then test a concrete sample with target sellers and seek actual paid/repeat use. No technical blocker; missing demand evidence is the commercial uncertainty.
- Rollback: remove this appended session entry and restore prior current-summary text if needed; no runtime or external state to roll back.

### 2026-10-05 — Clarify two discovery modes and draft monetization

- User expanded intended journey: describe an automation/product, discover and rank candidate companies above a threshold, explain missing capabilities and potential benefits, generate personalized email drafts; alternatively research which offers have observable opportunities in a selected market. Free trial and gated/quota-based draft generation are possible commercial choices.
- Advisory recommendation, not an adopted specification: first validate offer-to-company-to-evidence-to-draft in one supported service family; retain automated discovery in the product vision (manual lists were a validation shortcut). Treat a 70/100 threshold as fit/ranking, never an uncalibrated 70% buying probability. Later summarize service opportunities within explicit sampled markets; missing website evidence requires discovery sources beyond website crawling. Unsupported internal automation needs should remain unknown.
- Monetization advice remains a hypothesis: let a small trial expose the complete workflow including a few drafts; charge primarily for analysis capacity and repeated workflow value, with bulk drafts/export as paid conveniences. No prices or conversion forecasts established.
- Reopened official Claygent and LeadOS product pages on 2026-10-05 to check advertised overlapping capabilities; no hands-on validation performed.
- Exact file touched: `MEMORY.md` only via patch. No shell commands/tests/builds this turn; no application code exists. No external mutation, collection, outreach, deployment, new debt or known regression. Existing source/privacy/accuracy risks persist.
- DoD: clarification/advice delivered; milestone and existing exit gate unchanged. Pending: user choice of supported first service and whether to adopt a revised product scope, then concierge evidence and paid repeat-use validation. Rollback: remove this entry and the current-state product-clarification bullet; no runtime state affected.

### 2026-10-05 — Whole-project alignment for learning, academic presentation and sales

- User authorized scope alignment, professional technology/UI planning, academic/ADR structure and mandatory easy technical explanations after agent work. Applied these as project policy; did not start a full app or external account operation.
- Read all existing product/architecture/contracts/security/operations/testing/phase docs. Used Impeccable for planning, OpenAI Docs for model research, create-rule principles for scoped AGENTS updates. Impeccable context initially requested target selection; selected sole UI boundary apps/web from repo context. No visual build/review performed.
- Researched official OpenAI current model/structured output/data pages, Gemini model docs, Next/Supabase/Trigger/Crawlee, Brave storage/pricing, current Maps terms, Vercel commercial limitation, UI/test tool docs, Lemon Squeezy/Paddle/iyzico. GİB retrieval did not establish tax applicability. No legal exemption, provider acceptance or performance claim.
- Completed: coherent first-family discovery→evidence→fit→draft direction; dual learning/commercial gates; 18 development ADRs; quota/contract/state/deletion safeguards; design spec and separate settings; learning glossary/session, academic protocol/report/AI contribution records; phase prompts/backlog; runtime pin/lock and document validator.
- Checks: `node scripts/check-docs.mjs` exit 0 (80 Markdown, 121 path links, 18 ADRs before this close); `node --check scripts/check-docs.mjs` exit 0; pnpm lock creation and frozen lock commands in review record exit 0. Baseline-aware no-index/whitespace wrapper exit 0, 82 changed files/0 deleted before MEMORY; ordinary no-index diff status was initially misclassified and corrected. One initial Python generator SyntaxError (exit 1, no writes) was fixed and rerun exit 0. Npm pnpm-specific config warning is non-fatal.
- Partial/not done: executable app, UI verification, production sources, model eval, real users, payment approval/tax advice, migrations/restore, deploy/commit/push. No app tests/builds run. No secrets or customer data introduced. D1–D8/R1–R10 document outstanding risks; no known regression.
- DoD: M0 foundation complete only; next M1 B1. Assumptions and blocked live decisions are explicit in decisions.md. Rollback uses temporary baseline archive; prior dated logs preserved.
- Exact files touched this session (repository-relative):
  - `.nvmrc`
  - `AGENTS.md`
  - `CHANGELOG.md`
  - `CONTRIBUTING.md`
  - `DESIGN.md`
  - `MEMORY.md`
  - `PRODUCT.md`
  - `README.md`
  - `agent-prompts/README.md`
  - `agent-prompts/master-orchestrator.md`
  - `agent-prompts/phase-0-charter.md`
  - `agent-prompts/phase-1-market.md`
  - `agent-prompts/phase-2-product-validation.md`
  - `agent-prompts/phase-3-stack-cost.md`
  - `agent-prompts/phase-4-architecture-review.md`
  - `agent-prompts/phase-5-bootstrap.md`
  - `agent-prompts/phase-6-vertical-slice.md`
  - `agent-prompts/phase-7-eval-hardening.md`
  - `agent-prompts/phase-8-beta-launch.md`
  - `apps/web/README.md`
  - `docs/START-HERE.md`
  - `docs/academic/README.md`
  - `docs/academic/ai-contribution-log.md`
  - `docs/academic/evaluation-protocol.md`
  - `docs/academic/references.md`
  - `docs/academic/report-outline.md`
  - `docs/academic/results/README.md`
  - `docs/api/contract.md`
  - `docs/architecture/adr/0001-web-framework.md`
  - `docs/architecture/adr/0002-backend-framework.md`
  - `docs/architecture/adr/0003-database-provider.md`
  - `docs/architecture/adr/0004-background-jobs.md`
  - `docs/architecture/adr/0005-scraping-strategy.md`
  - `docs/architecture/adr/0006-llm-strategy.md`
  - `docs/architecture/adr/0007-deployment.md`
  - `docs/architecture/adr/0008-auth.md`
  - `docs/architecture/adr/0009-multi-tenancy.md`
  - `docs/architecture/adr/0010-observability.md`
  - `docs/architecture/adr/0011-analytics.md`
  - `docs/architecture/adr/0012-monorepo-build-tooling.md`
  - `docs/architecture/adr/0013-evidence-scoring-contract.md`
  - `docs/architecture/adr/0014-discovery.md`
  - `docs/architecture/adr/0015-billing-entitlements.md`
  - `docs/architecture/adr/0016-interface-system.md`
  - `docs/architecture/adr/0017-dual-track-gates.md`
  - `docs/architecture/adr/0018-retention.md`
  - `docs/architecture/adr/README.md`
  - `docs/architecture/system-design.md`
  - `docs/commercial/billing-and-launch.md`
  - `docs/commercial/quotas.md`
  - `docs/data-sources/source-register.md`
  - `docs/database/data-model.md`
  - `docs/design/experience-spec.md`
  - `docs/engineering/reviews/2026-10-05-foundation.md`
  - `docs/engineering/risk-register.md`
  - `docs/engineering/technical-debt.md`
  - `docs/learning/README.md`
  - `docs/learning/glossary.md`
  - `docs/learning/session-template.md`
  - `docs/learning/sessions/2026-10-05-foundation.md`
  - `docs/operations/deployment-backups.md`
  - `docs/operations/observability-cost.md`
  - `docs/operations/runbooks/provider-outage.md`
  - `docs/product/decisions.md`
  - `docs/product/implementation-backlog.md`
  - `docs/product/mvp.md`
  - `docs/product/project-brief.md`
  - `docs/product/roadmap.md`
  - `docs/product/scoring.md`
  - `docs/product/validation-plan.md`
  - `docs/product/workflows.md`
  - `docs/research/archive/market-analysis-2026-10-05-initial.md`
  - `docs/research/implementation-decisions-2026-10-05.md`
  - `docs/research/market-analysis.md`
  - `docs/security/data-privacy-policy.md`
  - `docs/security/threat-model.md`
  - `docs/testing/strategy.md`
  - `package.json`
  - `packages/domain/README.md`
  - `packages/evaluation/README.md`
  - `packages/providers/README.md`
  - `pnpm-lock.yaml`
  - `scripts/check-docs.mjs`

### 2026-10-05 — GitHub preparation (initial transfer)

- Scope: authorized GitHub setup, private source and web/SaaS explanation; M0 follow-up, M1 not started.
- Completed: private repo created via `gh repo create ... --private --source=. --remote=origin` (exit 0); squash-only merge, delete merged branches, issues enabled, wiki/projects disabled (PATCH exit 0). Actions workflow default read, PR approval disabled (PUT/GET exit 0).
- Files: .github/workflows/docs.yml, .github/PULL_REQUEST_TEMPLATE.md, .github/dependabot.yml, .gitattributes, SECURITY.md, README.md, CONTRIBUTING.md, CHANGELOG.md, MEMORY.md, docs/architecture/adr/0019-github-private-source-ci.md, docs/architecture/adr/README.md, docs/operations/github-workflow.md, docs/learning/glossary.md, docs/learning/sessions/2026-10-05-github.md, docs/academic/ai-contribution-log.md. First commit additionally tracks the pre-existing foundation files.
- Validation: Node document checker and JS syntax exit 0. Known credential-pattern search printed no matching paths (limited heuristic, not security certification); git check-ignore confirms .env/.env.local/outputs excluded. No customer data or secrets intentionally added. Action v6 refs resolved from official GitHub API and pinned by SHA; no app dependency added.
- Expected lookup failures: target repo initially absent; initial ADR lookup used wrong filename (0012-monorepo-tooling.md), corrected to existing 0012-monorepo-build-tooling.md. No content lost.
- Partial: commit/push, remote CI and branch protection availability must be verified next. No app tests/build/deploy possible. No new runtime debt; protection limitations, if any, must be recorded.
- DoD pending remote sync/CI result. Source stays private; no public showcase, paid upgrade, customer collection or deployment authorized by this step.
- Rollback: revert setup commits/configuration, retain private visibility and prior files; do not delete repo or expose source. Next: verify initial push and CI, record result, then return to M1 B1 on subsequent implementation work.

### 2026-10-05 — GitHub verification and closeout

- Initial `git add . && git diff --cached --check && git commit -m "chore: establish Prospect foundation and private GitHub workflow" && git push -u origin main`: exit 0, 99 files in e7aab93. `git rev-parse HEAD` and `git ls-remote origin refs/heads/main` both e7aab9356501a67a6023973a7546b2f7afa34bd8; clean worktree before closeout docs.
- `node scripts/check-docs.mjs`: exit 0, 85 Markdown / 132 local links / 19 ADRs before closeout. `node --check scripts/check-docs.mjs` and staged whitespace check exit 0.
- `gh run view 37328136364 --repo GalipEfeOncu/prospect-opportunity-intelligence --json name,event,conclusion,headSha,jobs,url`: exit 0, Repository checks / push / success, every check step passed on initial commit. Dependabot run 37328144135 also success; major-update proposals #1/#2 left open for review.
- GitHub settings GET verified private/main, squash-only, delete merged branch, issues on, wiki/projects off; Actions enabled, default read and cannot approve PRs. `gh api repos/GalipEfeOncu/prospect-opportunity-intelligence/branches/main/protection`: exit 1 / HTTP 403, requires Pro or public. No upgrade or public switch; D9 recorded, not a failed app test.
- Closeout files: MEMORY.md, docs/operations/github-workflow.md, docs/engineering/technical-debt.md, docs/learning/sessions/2026-10-05-github.md. These preserve exact outcomes and limitation. Subsequent evidence-only commit will be checked and pushed, with its final remote state reported in chat.
- DoD: requested private repository, initial sync, verified document CI and web/SaaS explanation complete. Enforced main protection unavailable (documented limitation); M1 app not started, no application tests/build/deployment. No customer data, provider spending, live scraping or public showcase added. Unknown merchant/source/model gates remain.
- Next exact work: M1 B1 on a codex/ branch when implementation resumes; before accepting major Dependabot updates inspect compatibility and CI. Protection revisited before external collaborator/M3. Rollback setup through Git revert and explicit setting edits; retain private visibility. No database or runtime state to restore.

### 2026-10-06 — Beginner project walkthrough

- Scope: user requested a short plain-Turkish explanation of the project, chosen structure/tools and how to proceed. No implementation or vendor change requested.
- Read current MEMORY, AGENTS, README, roadmap/backlog, START-HERE, architecture, relevant ADRs and quotas. Global memory search found older research-first notes; current repository gates take precedence (synthetic M1 does not wait for customer validation).
- Verified `git status --short --branch` (exit 0): main tracking origin/main, clean before this note; `rg --files apps packages` (exit 0): only manifests/README boundaries, no application source. Remote settings/CI and current vendor availability were not rechecked in this explanatory session.
- Completed: explanation prepared for product flow, evidence versus purchase probability, tool responsibilities, code/document boundaries and M1-first learning sequence. No claim user has learned the concepts. M0 remains document-complete; M1 unstarted. Closing M1 still needs runnable synthetic flow, scoped checks and narrow-screen evidence.
- Exact files touched: MEMORY.md only, this session log. No product/architecture/security/cost changes, new debt or runtime regressions. Existing source/model/payment uncertainties remain; no data collected or paid services enabled.
- Validation: `node scripts/check-docs.mjs` and `git diff --check` run after this note; results reported in chat. No app tests/build (no app). No commit/push/deployment in this session; note stays local.
- Next: M1 B1 foundation and then B2–B7 in small checked steps. User first reads START-HERE, follows the demo and learns each changed part; commercial validation remains a separate later gate. Rollback: remove only this appended entry if needed; no runtime state affected.

### 2026-10-06 — Discovery, Apify, model and skill discussion

- User asked how company discovery can be fast/cheap, whether Apify fits, which model/API to use and whether area-specific skills make sense. Read current handoff/protocol/README/roadmap, discovery/source constraints and official vendor/skill sources. Applied openai-docs and find-skills for research; no installs or live provider calls.
- Current milestone remains M1 next, not implemented. Explained bounded discovery versus all firms, source rights, HTTP-first filtering, deduplication, evidence-only AI and selected-only drafts. Existing Luna/Gemini candidates retained, no production quality/cost/availability claim. Apify investigated as an optional source/runtime, not approved Maps database.
- Files touched: docs/learning/sessions/2026-10-06-discovery-ai-skills.md (new, dated sources and proposed routing); MEMORY.md (append only; earlier local walkthrough entry preserved). No accepted ADR/AGENTS/stack/retention change; skill routing remains a proposal.
- Read commands and GitHub metadata checks exit 0; git status before edits showed only pre-existing local MEMORY.md change. Web: Apify single skill-directory page returned internal error twice; official raw SKILL.md and GitHub repo metadata succeeded, individual install count unknown. Registry search found current project summary, but checkout remains authoritative.
- Completed: research/teaching response and durable learning note. Validation commands after write: node scripts/check-docs.mjs and git diff --check, results in chat. No app tests/build (no source), no commit/push/deploy, spend, secret entry, collection or skill installation.
- Risks/debt unchanged: source storage/display/export rights, model Turkish quality/latency, payment eligibility still open. Popular skill counts are discovery signals, not security proof. Next: adopt reviewed per-area skill routing if requested, then M1 B1; live comparisons only within source/budget gates. Rollback: remove new note and this session entry only, preserving previous local work. DoD for discussion complete; product milestones unchanged.

### 2026-10-07 — No-Gemini, provider-free demo and academic quality

- User explicitly excludes Gemini, requests a free presentation path alongside paid commercial architecture, asks whether quality suits architecture course and capstone. Clarified Fırat University Software Engineering; reuse is not their concern. No university regulations were inferred or verified; quality assessment scoped accordingly.
- Read MEMORY→AGENTS→README/current roadmap and relevant ADR/contracts/testing/academic docs. Official Supabase local development and Next self-hosting pages read 2026-10-07; local free/offline capability is vendor documentation, project runtime not verified.
- Completed: ADR0020 supersedes 0006 (no Gemini integration/eval/fallback, rules-only vs live AI); ADR0021 supersedes 0007 (local no-provider-fee demo after initial downloads, shared domain/API/SQL, strict demo/live separation). Updated active references, API/schema provenance, quotas, backlog/offline acceptance, academic evaluation v2, course/capstone and learning notes. Historical references preserved with explicit supersession notices.
- New debt D10: local hardware/startup/offline E2E not measured, due M1 B1/B7. M0 design remains complete, M1 not implemented. Draft template is not real AI; synthetic examples are not real market results. Production gates and paid model access/quality/source rights remain unresolved.
- Pre-existing local MEMORY change and untracked 2026-10-06 learning note preserved; latter gained only a current-policy notice. No source/dependency/migration installed; no provider call/spend/collection/publish/commit/push. No known runtime regression; source still absent.
- Verification: `node scripts/check-docs.mjs` exit 0 (91 Markdown files, 163 local links, 21 ADRs); `git diff --check` exit 0 before this closing entry, rerun afterwards. `rg` inspected Gemini references; active policy now excludes it, retained positive references are explicitly historical. No app tests/build/offline proof yet. DoD: requested design revision and quality advice complete; free-running product and academic experiments remain future work.
- Next exact action: M1 B1 implement local foundation to execution-profiles acceptance, then B2–B7; architecture course can use current requirements/ADR rationale before product completion. Capstone adds implemented system and measured baseline comparison; multiple AI vendors/payments/customers are not prerequisites to the engineering evaluation.
- Rollback: reverse this bounded document change if explicitly requested, preserving prior local notes and history; do not silently reinstate Gemini. No runtime/database state to undo.
- Exact files touched this session (repository-relative):
  - `CHANGELOG.md`
  - `MEMORY.md`
  - `README.md`
  - `agent-prompts/phase-5-bootstrap.md`
  - `docs/academic/README.md`
  - `docs/academic/ai-contribution-log.md`
  - `docs/academic/course-and-capstone.md`
  - `docs/academic/evaluation-protocol.md`
  - `docs/api/contract.md`
  - `docs/architecture/adr/0006-llm-strategy.md`
  - `docs/architecture/adr/0007-deployment.md`
  - `docs/architecture/adr/0020-ai-policy-no-gemini.md`
  - `docs/architecture/adr/0021-zero-provider-cost-demo.md`
  - `docs/architecture/adr/README.md`
  - `docs/architecture/execution-profiles.md`
  - `docs/architecture/system-design.md`
  - `docs/commercial/quotas.md`
  - `docs/database/data-model.md`
  - `docs/engineering/technical-debt.md`
  - `docs/learning/glossary.md`
  - `docs/learning/sessions/2026-10-06-discovery-ai-skills.md`
  - `docs/learning/sessions/2026-10-07-free-demo-academic.md`
  - `docs/operations/deployment-backups.md`
  - `docs/product/decisions.md`
  - `docs/product/implementation-backlog.md`
  - `docs/product/mvp.md`
  - `docs/product/roadmap.md`
  - `docs/research/implementation-decisions-2026-10-05.md`
  - `docs/testing/strategy.md`

### 2026-10-07 — Bounded data reuse explanation

- User asked whether company data is fetched repeatedly or stored, balancing request cost and unlimited accumulation. Read current handoff/protocol/README/roadmap, ADR0018, database, quotas and privacy. M1 remains next; closing evidence unchanged (working offline synthetic E2E and scoped checks).
- Clarified accepted design: PostgreSQL, tenant-scoped research, minimal permitted facts/provenance, no default raw HTML, 90-day analysis/evidence/draft retention, 30-day evidence freshness and 14-day ops logs as engineering assumptions, subject to shorter source terms. Freshness is not retention and a read is not a new observation.
- Proposed only: source-authorized per-workspace cache/reuse, exact relevant context/version keys, selective refresh and bounded storage admission. No global shared company database, new cache TTL, billing change or silent refresh authorized/adopted. New search-cache/storage-cap behavior needs a follow-up ADR and contract tests if implemented.
- Exact files touched this session: docs/learning/sessions/2026-10-07-data-reuse.md (new); MEMORY.md (append only). All earlier local edits preserved. No dependency/code/migration/provider/real data/spend/commit/push/deploy.
- Validation: required `node scripts/check-docs.mjs` and `git diff --check` run after note; results reported in chat. No app tests/build because app source absent. No runtime regression/new implementation debt; current data rights/cost/eval unknowns remain.
- DoD: conceptual answer complete; cache behavior is not implemented or benchmarked. Next implementation remains M1 B1; if promoting reuse details to accepted architecture, specify query/fact/draft boundaries, quotas, deletion and tenant denial tests first. Rollback: remove this note and appended entry only.

### 2026-10-09 — TÜBİTAK 2209-A suitability assessment

- Milestone: M0 advisory assessment; M1 implementation still absent. User requested whole-project understanding, 2209-A suitability/risk and whether a new project is preferable. Read handoff/protocol/README, product/design/roadmap/scoring/workflows, architecture/profiles/relevant ADRs, API/schema, source/privacy/risk/debt/testing and academic/evaluation documents. Relevant global memory used only for continuity; current repo verified directly.
- Official live sources read: 2026 program page, 2026 call PDF, application-content note and GenAI guide. Student/advisor deadline 2026-11-11 17:30; institutional e-signature 2026-11-16–23; 12 months and 12,000 TL maximum; scientific quality/method/management/impact weights 35/25/20/20. Earlier guessed 2025 PDF URL returned 404; corrected via official program's current 2026 links. No external-source collection, account access, outreach or provider spend.
- Completed: evidence-bounded advisory report, narrower ranking research proposal, learning concepts/session and AI contribution entry. Not completed/not attempted: scientific literature review, advisor approval, eligibility verification, data permissions/labels, application submission, code or benchmark. Proposed scope did not change accepted product/protocol/ADR. No acceptance percentage or newness claim.
- Exact files touched: `docs/academic/2209-a-assessment-2026-10-09.md` (new); `docs/academic/README.md`; `docs/academic/ai-contribution-log.md`; `docs/learning/glossary.md`; `docs/learning/sessions/2026-10-09-2209-a-assessment.md` (new); `MEMORY.md`. Prior unrelated edits preserved; no CHANGELOG change because no product/operational behavior changed.
- Commands/results: project reads and `rg --files apps packages` exit 0 (README/manifests only); `node scripts/check-docs.mjs` exit 0, PASS 94 Markdown files/169 local links/21 ADRs/runtime pins; `git diff --check` exit 0. Initial combined patch rejected on unmatched glossary context before changes; corrected with separate verified-context patches. No app tests/build because application absent. No commit/push/deployment.
- DoD: requested advisory assessment delivered; program fit conditional on narrower question and eligibility. Literature contribution, defensible independent labels, sufficient ranking tasks/sample and lawful data access are unresolved research risks, not new runtime debt. Next: advisor discussion plus short literature/data-labeling feasibility; M1 B1 remains implementation next step. Rollback only this session's report/learning files and bounded additions; preserve earlier logs/edits and all runtime/ADR state.

### 2026-12-10 — Local project walkthrough

- Milestone: M0 document-level review. Closing evidence: current file inventory, roadmap and document checks. M1 remains unstarted. Its finish requires the local synthetic flow from offer to deletion after an offline restart, plus the scoped application and interface checks.
- Read the handoff, protocol and README, then reviewed roadmap/backlog, product, UI, scoring, architecture/ADRs, demo profile, API/data contracts, source register and academic evaluation plan. Prepared a plain-Turkish walkthrough with an illustrative appointment-intake example.
- Exact files: `MEMORY.md` and `docs/learning/sessions/2026-12-10-project-walkthrough.md` (new). Existing local changes preserved. No changes to the product, application, decisions, academic deliverables or changelog.
- Checks: `git status --short --branch`, scoped file inventory, `node scripts/check-docs.mjs`, independent PowerShell ADR structure/index check, and `git diff --check` exited 0. The standard checker skips ADRs on Windows because it expects slash-separated paths. The independent check covered 21 numbered decisions. No app tests, build or UI review were possible. Host Node reported v24.20.0 while the project pin is v24.21.0.
- DoD: walkthrough grounded in the checkout. Real source rights, measured model quality, repeat customer use and payment remain open. No new runtime debt or data collection. Next: M1 B1, create the runnable local web foundation with dependency pins, checks and fixture-only configuration. Rollback: remove this entry, the current-state review bullet and the new learning note.

### 2026-12-10 — Course slide review and documentation plan

- Milestone: M0 academic documentation. Closing evidence: page-level mappings from the five supplied lecture PDFs to a proposed Prospect documentation plan and the existing repository decisions. M1 remains unstarted.
- Completed: extracted text from all 240 PDF pages using temporary PyMuPDF and visually reviewed page sheets, including image-only slides. Read product, design, architecture/ADRs, API/data and academic/test documents. Documented the lab-specific submission instructions and proposed the corresponding Use Case text/diagram, Class and Sequence diagrams for `UC-01`. Listed the existing documentation to retain, ADR lifecycle, pattern use and three planned quality checks. No change to accepted architecture, code, roadmap or commercial scope.
- Exact files: `docs/academic/course-and-capstone.md`, `docs/academic/ai-contribution-log.md`, `docs/learning/glossary.md`, `docs/learning/sessions/2026-12-10-course-documentation.md` (new), `MEMORY.md`. Existing edits preserved.
- Checks: `pdftotext` was unavailable. `uv pip install --target <temp> pymupdf pillow` and the Python PDF extraction/render exited 0. `node scripts/check-docs.mjs`, the independent numbered ADR check and `git diff --check` exited 0. No application, test or build to verify. The Windows ADR counting limitation is unchanged.
- DoD: the requested plan and repository document inventory are recorded. Formal final-project rubric, actual diagrams, runnable demo and verified test evidence remain open. No new runtime debt or data collection. Next course artifact: write `UC-01`, then draw and cross-check its three UML views. M1 engineering next step remains B1. Rollback: revert only the new guide section changes, glossary and contribution additions, this log/current-state bullet, and new learning note.

### 2026-12-10 — Versioned course design and tool research

- Milestone: M0 design package. Closing evidence: UC-01 text, Use Case/Class/Sequence sources and previews, acceptance traceability, validated ADR workflow and GitHub branch history. M1 B1 remains the next implementation step.
- Git: fetched two newer commits via HTTPS after SSH host verification failed. Preserved upstream README and byte-matching prior files, retained eight local coursework changes on `codex/course-design`, and switched this repository's remote to HTTPS. Commit `c80e09c` and its initial branch push exited 0. Commits `f9547f1` and `36f2962` recorded the Windows checker and the design package. Commits created by the agent use a per-command Codex author identity. Main and repository visibility are outside the branch changes.
- Files preserved in first commit: `MEMORY.md`, `docs/academic/ai-contribution-log.md`, `docs/academic/course-and-capstone.md`, `docs/learning/glossary.md`, `docs/learning/sessions/2026-10-11-course-introduction.md`, `docs/learning/sessions/2026-10-17-course-registration.md`, `docs/learning/sessions/2026-12-10-course-documentation.md`, `docs/learning/sessions/2026-12-10-project-walkthrough.md`.
- New changes: `scripts/check-docs.mjs`, `README.md`, `CHANGELOG.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `.agents/skills/prospect-design-sync/SKILL.md`, `docs/academic/README.md`, `docs/academic/course-and-capstone.md`, `docs/academic/ai-contribution-log.md`, `docs/architecture/adr/0022-versioned-uml.md`, `docs/architecture/adr/README.md`, `docs/architecture/system-design.md`, `docs/design/README.md`, `docs/design/use-cases.md`, `docs/design/class-diagram.md`, `docs/design/research-sequence.md`, `docs/design/diagrams/use-cases.puml`, `docs/design/diagrams/use-cases.svg`, `docs/design/diagrams/research-class.puml`, `docs/design/diagrams/research-class.svg`, `docs/design/diagrams/research-sequence.puml`, `docs/design/diagrams/research-sequence.svg`, `docs/engineering/skills-and-tools.md`, `docs/testing/research-traceability.md`, `docs/testing/strategy.md`, `docs/operations/github-workflow.md`, `docs/learning/glossary.md`, `docs/learning/sessions/2026-12-10-course-design-infrastructure.md`, `MEMORY.md`.
- Verification: `node --check scripts/check-docs.mjs`, `node scripts/check-docs.mjs`, `git diff --check`, and staged whitespace checks exited 0. The isolated bad-ADR fixture gave the expected checker exit 1 and the wrapper assertion exited 0. PlantUML 1.2026.10 `-checkonly`, SVG and PNG rendering, SVG XML checks and same-environment byte comparison passed for all three views. Verified the official PlantUML and Temurin SHA-256 values. Skill Creator's `quick_validate.py` exited 0. App tests/build remain pending an implementation.
- Completed design and docs maintenance, including a local skill. Official Supabase and Playwright skills are candidates for B3 and B4–B7. No third-party skill installed in the repo, production service enabled, customer data collected or app dependencies added. No new runtime debt. Main risks and formal course rubric remain open. Rollback with scoped Git reverts, keeping upstream history, diagrams and outputs in sync. Next: implement M1 B1 on a separate work branch.

### 2026-12-11 — Repository SSH and direct main workflow

- Milestone: M0 source management. Done when this checkout authenticates over SSH, `main` includes the course commits by fast-forward, and its push-triggered Actions job succeeds. Next application step remains M1 B1.
- Installed the GitHub-published Ed25519 server key in the Windows user's SSH host store. Generated a repository-scoped Ed25519 pair outside the checkout, confirmed the private file's access controls and registered the public key as a write-enabled deploy key (HTTP 201). Selected the key via this repository's `core.sshCommand`. Verified `ssh -T` with GitHub's expected exit 1 and the repository greeting, then `git ls-remote` and `git fetch` exit 0. No credentials or key material were committed.
- `node --check scripts/check-docs.mjs`, `node scripts/check-docs.mjs`, and `git diff --check` exited 0 (108 Markdown files, 302 local links, 23 ADRs at the workflow commit). Fast-forwarded `main` from `0839d76` to `d08106b` and pushed it over port 22. The separate readback on port 22 timed out (Git exit 128). Verified exact remote `d08106b` over GitHub's port 443 endpoint (exit 0) and changed this checkout's `origin` to the proven SSH address. [Main push CI run](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/runs/48656663911) completed successfully. GitHub marked existing draft PR #3 merged. No new PR or force push.
- Exact repository files: `AGENTS.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `docs/architecture/adr/0019-github-private-source-ci.md`, `docs/architecture/adr/0023-solo-main-workflow.md`, `docs/architecture/adr/README.md`, `docs/engineering/skills-and-tools.md`, `docs/engineering/technical-debt.md`, `docs/learning/glossary.md`, `docs/operations/github-workflow.md`, `docs/learning/sessions/2026-12-11-github-ssh.md`, `MEMORY.md`. Local-only SSH files: user-profile `known_hosts`, `id_ed25519_prospect_github`, `id_ed25519_prospect_github.pub` and repo `.git/config`.
- No application, deployment or paid configuration. Known limitation: one port 22 timeout recovered by using port 443. The repository-specific private key uses Windows file access controls and no passphrase. Rollback: revert the documentation change in a new commit, set this checkout's remote back to HTTPS and revoke only the repository-scoped GitHub key if SSH is retired.
