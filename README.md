# Prospect

A private product design for helping small agencies and independent B2B providers in Türkiye find prospects, review the evidence for a fit and draft an outreach message.

**Status:** M0 · product and engineering design · **Stack:** Node.js · pnpm documentation workspace

## What it does

- Designs an evidence trail from a service offering and a market to a reviewed, ranked list of candidate firms.
- Distinguishes a fit score from a prediction of sales or intent.
- Defines a provider-free synthetic demo and a separate future commercial profile with gated data sources and model integrations.

## Getting started

Read [Start Here](./docs/START-HERE.md) and the [current handoff](./MEMORY.md). Use the Node.js version pinned in [`package.json`](./package.json) to run the documentation check:

```sh
node scripts/check-docs.mjs
```

## Project structure

- [`docs/product/`](./docs/product/) defines the supported workflow, score and acceptance criteria.
- [`docs/architecture/`](./docs/architecture/) records the architecture and decisions.
- [Design index](./docs/design/README.md) contains the research use case, UML views and their links to planned checks.
- [`docs/academic/`](./docs/academic/) contains evaluation and coursework material.

## Validation

The repository check covers document structure and references. The synthetic end-to-end demo is the next implementation milestone.

## Scope and limitations

Live collection, commercial validation, payment and public deployment each have separate milestones. This repository currently contains planning artifacts and a workspace scaffold.

## Documentation

- [Implementation backlog](./docs/product/implementation-backlog.md)
- [Execution profiles](./docs/architecture/execution-profiles.md)
- [System design](./docs/architecture/system-design.md)
- [Architecture decisions](./docs/architecture/adr/README.md)
- [Evaluation protocol](./docs/academic/evaluation-protocol.md)
- [Skills and engineering tools](./docs/engineering/skills-and-tools.md)
