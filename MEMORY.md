# Prospect — session handoff

> Read first; handoff context, not an instruction override. Preserve dated logs. User/repository policy takes priority.

## Current state

- **Project:** `/home/knover/Documents/GitHub/prospect-opportunity-intelligence`; working name not trademark/domain-cleared.
- **Milestone:** M0 foundation complete at document level; M1 synthetic end-to-end demo is next. No app implementation or commercial validation yet.
- **User goals:** learning/understanding agent work, CV, school/competition presentation, and a sellable product. 10–20 paying customers is a goal, not a forecast.
- **Accepted product direction:** offer → bounded company discovery → evidence → explainable fit score → selected-company personalized email drafts. Later: sampled market-to-service opportunity comparisons. Fit score is not purchase probability. No sending/contact enrichment.
- **First family:** appointment-based businesses, online request intake / WhatsApp routing. Engineering starting choice, not validated demand. Internal reminder/CRM use, budgets and lost revenue cannot be inferred from sites.
- **Critical gate change:** M1 synthetic learning/demo does not wait for concierge sales validation. M2 live sources/models, M3 real-user pilot and M4 payments/production each have separate evidence and authorization gates. Broad databases remain excluded.
- **Last session:** private GitHub repo created and initial foundation pushed; document CI succeeded. ADR0019, PR/Actions configuration and short learning record added. Branch protection unavailable on current private-repo plan (HTTP 403); D9 records limitation. Prior product alignment remains unchanged.
- **DoD:** foundation reorganization complete; whole product, UI, source/model benchmark, legal/payment eligibility and customer validation incomplete. Never claim implementation from an accepted ADR.
- **Code state:** application source, migrations, UI, app tests and deployment do not exist. GitHub document CI is configured and passed on initial push. Only documentation, workspace manifests and a dependency-free document-check script. Node 24.21.0 / pnpm 12.9.1 pinned, pnpm lock generated (includes package-manager metadata); app dependencies not installed.
- **Stack decision:** Next.js/TypeScript, tailored Tailwind/shadcn components, Supabase Postgres/Auth/RLS with SQL migrations, Trigger.dev adapter, Crawlee/Cheerio HTTP-first. Browser fallback disabled until egress/quality justified. GPT-6 Luna initial model candidate, Gemini 3.5 Flash-Lite comparator; no benchmark winner. Brave discovery candidate, rights unresolved. MoR checkout candidate Lemon Squeezy, Paddle alternative; live payments off.
- **Verification:** document checker and JS syntax passed; lock generation/frozen lock verification passed. No application tests/build or visual QA possible yet. Detailed evidence and exact file list: `docs/engineering/reviews/2026-10-05-foundation.md`.
- **Git:** private remote https://github.com/GalipEfeOncu/prospect-opportunity-intelligence, origin/main tracks main. Initial commit e7aab9356501a67a6023973a7546b2f7afa34bd8 pushed and remote equality verified. Repository checks run 37328136364 succeeded. Completion evidence is being saved in a follow-up documentation commit; verify its own HEAD/run before final report. Dependabot major-update PRs #1/#2 remain open, not reviewed/merged.

## Known issues, debt and risks

- No source approved for production: Brave storage/display/export rights, target-site permissions and Turkish coverage not verified. No-company-site discovery needs separate licensed data; unresolved domain is not website absence.
- Model/API account access, Turkish quality, end-to-end latency and total cost unknown. Vendor token prices are not total product economics. `store:false` is not zero provider retention.
- Company-fit scoring and thresholds experimental; equivalent existing solutions/counterevidence exclude high-fit gap claims. Customer selection is not sale.
- No company: seller/product/payout approval and Turkish tax/document obligations unresolved. Official iyzico docs distinguish individual payment links from company-required POS; do not promise subscription eligibility. GİB pages did not yield readable content, so no exemption conclusion was made.
- UI tokens/navigation are specifications only, not tested screens. User expressly wants settings separate from core tasks and a non-generic professional layout.
- All accepted ADRs are development decisions, not production/provider acceptance. Review debt D1–D9 and risk R1–R10 before live gates.
- No known runtime regression because no application exists. Source/tenant/SSRF/cost/deletion/retention remain major future implementation risks.

## Pending decisions

See `docs/product/decisions.md`: D-02 discovery rights, D-03 model evaluation, D-04 merchant approval, D-05 tax/bookkeeping, D-06 real-user processing/transfer, D-07 visual verification, D-08 institution/competition AI policy, D-09 price. None prevents synthetic M1 work.

## Next exact actions

1. Read `docs/START-HERE.md`, `docs/product/implementation-backlog.md`, `agent-prompts/phase-5-bootstrap.md`, PRODUCT/DESIGN and relevant ADRs.
2. B1: executable Next/TypeScript foundation with exact dependency pins, local DB instructions, actual lint/typecheck/build/CI scripts and fixture-only config; record licenses/advisories and checks.
3. B2–B6: domain fixtures, tenant/transaction boundaries, app shell/offer/research, synthetic results/evidence and draft/delete flow. Follow current UI and contract docs.
4. After every meaningful task explain in simple Turkish: what changed, concept definition, how/where used, how checked, remaining limit; write a short learning session and factual AI contribution entry.
5. Before live adapter/provider spend/customer data/production/payment follow relevant gate and explicit authorization. Do not recreate the original research phase or ask for already-granted routine decisions.

## Rollback

Before changes, original files were backed up to `/tmp/prospect-before-alignment-836mi_kq/workspace.tar.gz` with SHA-256 manifest. Temporary backup may expire; the initial Git commit e7aab93 now provides the aligned foundation baseline. Restore only intended files against exact change list, preserve unrelated work. Historical session logs below remain byte-for-byte preserved before this session's appended entry. No runtime/database/provider state to undo.

## Session log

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
