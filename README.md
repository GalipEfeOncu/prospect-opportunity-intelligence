# Prospect

A private product design for helping small agencies and independent B2B providers in Türkiye find prospects, review the evidence for a fit and draft an outreach message.

**Status:** M1 B5 · local research results and evidence · **Stack:** Next.js · TypeScript · Supabase

**Projeye yeni katıldıysan** [beş dakikalık başlangıç ve inceleme rehberini](./docs/START-HERE.md) aç. Codex'te proje klasörünü seçip **“devam et”** yaz. [Aktif iş ve kabul ölçütleri](./docs/operations/agent-handoff.md) buradan takip edilir.

## What it does

- Designs an evidence trail from a service offering and a market to a reviewed, ranked list of candidate firms.
- Distinguishes a fit score from a prediction of sales or intent.
- Defines a provider-free synthetic demo and a separate future commercial profile with gated data sources and model integrations.

## Getting started

Install Node.js 24.24.0, pnpm 12.9.1 and Docker with Compose v2. Start Docker and run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm demo:setup
pnpm dev
```

Open <http://127.0.0.1:3000> and choose **Demoya gir**. In **Örnek Ajans**, choose **Yeni araştırma** and the sample Elazığ offer. The local worker runs from the same terminal and publishes synthetic candidates. Open a candidate and select **Kanıtı göster** to inspect the observation behind a score contribution. See [the web setup and test guide](./apps/web/README.md).

## Project structure

- [`docs/product/`](./docs/product/) defines the supported workflow, score and acceptance criteria.
- [`packages/domain/`](./packages/domain/README.md) contains the offer, evidence and scoring rules.
- [`docs/architecture/`](./docs/architecture/) records the architecture and decisions.
- [Design index](./docs/design/README.md) contains the research use case, UML views and their links to planned checks.
- [`docs/academic/`](./docs/academic/) contains evaluation and coursework material.

## Validation

The repository checks cover Markdown references, formatting, lint, TypeScript, unit tests and builds. `pnpm check:domain` covers scoring with synthetic evidence. `pnpm test:db` checks workspace isolation and research admission. `pnpm test:browser` covers offer and research forms at desktop and 390px using disposable databases. See [the test strategy](./docs/testing/strategy.md) for commands and scope.

## Scope and limitations

The local web flow covers sign-in, offer versions, research submission, fixture-backed scoring and the evidence panel. Drafting, exports and deletion are later M1 items. Live collection, commercial validation, payment and public deployment each have separate milestones.

## Documentation

- [Implementation backlog](./docs/product/implementation-backlog.md)
- [Execution profiles](./docs/architecture/execution-profiles.md)
- [System design](./docs/architecture/system-design.md)
- [Architecture decisions](./docs/architecture/adr/README.md)
- [Evaluation protocol](./docs/academic/evaluation-protocol.md)
- [Skills and engineering tools](./docs/engineering/skills-and-tools.md)
