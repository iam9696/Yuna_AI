# Yuna_AI
Multi-agent LLM framework: the model generates, the system decides
# Multi-agent framework for software generation, verification and integration

Personal project in AI systems architecture and engineering.
**TypeScript · Node.js · Next.js · LLM APIs · Local models**

*[Versión en español](README.es.md)*

---

## What it is

A platform that coordinates multiple LLM-based agents to take a software project from idea to verified code: discovery, architecture, planning, construction and quality control.

The design premise is simple: **the model generates, the system decides**. Whatever an LLM produces is a proposal. Before it becomes project state, it goes through deterministic validation: parsers, compilers, tests, builds and explicit rules. No model certifies its own work.

## The problem it addresses

LLM agents are good at generating and unreliable at governing themselves. When a chain of agents builds real software, the typical failures are:

- outputs with the wrong shape that get accepted anyway;
- too much or too little context in each call;
- work that is lost or duplicated on retry;
- decisions nobody can attribute or review afterwards.

This framework treats those failures as engineering problems, with rules, contracts and traces, not as prompt problems.

## Core capabilities

### Agent orchestration
- Phased execution with specialised roles, retries, and work sent back to the responsible phase when a review rejects it.
- Two-layer review: semantic review by LLM judges, and objective verification by compiler, linter, tests and build.
- Quality gates per unit of work and for the whole project.

### Prompt and knowledge composition
- Prompts composed from pieces instead of monolithic prompts. Each piece answers a single question (role, domain, technology, engagement mode, execution state) and is combined according to the task.
- Atomic, verifiable knowledge units, each with its rule, who checks it and its cited source. Only the units the task needs are loaded.
- Rule-based activation of specialised areas from the project's requirements, with the cause of each activation recorded.

### Providers and models
- Routing across paid providers, free providers and local models, escalating with the difficulty of each call.
- Spend control with a per-run ceiling.
- Privacy-oriented architecture: sensitive and exportable data are kept separate, with the option of local processing to reduce what is sent to external providers.

### Traceability and state
- Every generated artifact can be traced to the requirement that asked for it, the run that produced it and the system version that validated it. Gaps and unresolved references are detected.
- Concurrency and recovery: owned locks, atomic writes, idempotent operations, and resumption without duplicating work or mixing runs.
- Static analysis of the generated code over its syntax tree, so each agent receives the context that belongs to it.

### Controlled execution
- External tools launched without a shell, with binaries resolved from the project itself and validated paths.
- Strict separation between generated content, its verification and its publication.

## Engineering of the development process itself

The framework is developed with the same approach it applies to its agents.

- **Integration pipelines for agentic workflows.** Several development agents work in parallel, each on an isolated branch with a bounded set of files. Their deliveries are integrated after a series of gates: typecheck, result replay, parity checks, corpus regression and a suite of more than 7,800 automated tests.
- **Fenced working environment.** Isolated working copies, repository zones with a defined owner, and execution state written only by the system, never by hand.
- **Measurement instruments.** Deterministic detectors that turn a defect found once into a repeatable check, each validated with a negative control.
- **Reproducible evaluation.** Frozen test data, simulated providers, corpus replay, and every metric compared against the system version that produced it.
- **Reusable workflows for AI assistants.** Standardised procedures for verification, task assignment, integration and diagnosis, plus persistent memory across sessions.
- **Observability.** A local console for inspecting runs, and a panel that detects crashes, loops and saturation in agent sessions.
- **Documentation governance.** One operational contract per module, a decision log that records why each choice was made, and the rule that code contains only code.

## Architecture at a glance

```mermaid
flowchart LR
    R[Requirements] --> C[Context composition]
    C --> A[LLM agents]
    A --> V{Deterministic validation}
    V -- rejection with reason --> A
    V -- approved --> E[(Project state)]
    E --> Q[Quality control]
    Q -- debt detected --> A
    Q --> P[Verified code]
```

The system is split into two zones:

| Zone | What it does | What it never does |
|---|---|---|
| **Generative** | Proposes content: analysis, design, plans, code, reviews | Decides state or transitions |
| **Deterministic** | Validates, persists, decides transitions and records evidence | Gets replaced by a model's judgement |

## Repository contents

| Folder | What it holds |
|---|---|
| `services/agents/` | The framework's modules. Apart from `prompts/` and the map in `docs/`, each module only carries a `CLAUDE.md` with its file and lines counts: the code is not public. |
| `services/agents/prompts/` | The prompt corpus, organised by axes: short pieces, each with verifiable contracts and a cited source, combined per task instead of one monolithic prompt per phase. |
| `.claude/agents/` | The specialised agents that work on the project, each with its own zone and limits. |
| `.claude/skills/` | Reusable procedures for AI assistants: verification, integration, diagnosis. |
| `.claude/rules/`, `.claude/hooks/`, `CLAUDE.md` | Repository rules and a hook that blocks manual edits to execution state. |
| `services/agents/docs/MAPA_BLOQUES.md` | The block-by-block architecture mapping method, with its contents anonymised. |
| `scripts/visor-3d/` | 3D architecture viewer (React + Three.js), with anonymised data. |

Desglose por módulo (services/agents/)

  📁 application — 9 files, 2965 lines
     .ts             9 files      2965 lines

  📁 config — 55 files, 10531 lines
     .ts            55 files     10531 lines

  📁 docs — 86 files, 12800 lines
     .md            86 files     12800 lines

  📁 engine — 115 files, 42338 lines
     .ts           115 files     42338 lines

  📁 gateway — 230 files, 33889 lines
     .test.ts       26 files      8274 lines
     .ts            83 files     13918 lines
     .mjs            2 files        25 lines
     .js           119 files     11672 lines

  📁 governance — 3 files, 578 lines
     .ts             3 files       578 lines

  📁 indexer — 14 files, 2415 lines
     .ts            14 files      2415 lines

  📁 interfaces — 9 files, 857 lines
     .ts             9 files       857 lines

  📁 macro — 5 files, 665 lines
     .ts             5 files       665 lines

  📁 metrics — 42 files, 7745 lines
     .ts            42 files      7745 lines

  📁 prompts — 2547 files, 42430 lines
     .md          2547 files     42430 lines

  📁 providers — 19 files, 2924 lines
     .ts            19 files      2924 lines

  📁 registry — 29 files, 5047 lines
     .ts            29 files      5047 lines

  📁 runners — 14 files, 1979 lines
     .ts            14 files      1979 lines

  📁 runtime — 81 files, 22151 lines
     .ts            81 files     22151 lines

  📁 schemas — 14 files, 2400 lines
     .ts            14 files      2400 lines

  📁 scripts — 103 files, 31192 lines
     .ts            96 files     31114 lines
     .md             3 files        54 lines
     .js             4 files        24 lines

  📁 testing — 1116 files, 278895 lines
     .test.ts      974 files    255662 lines
     .ts            37 files      9285 lines
     .md           104 files     13934 lines
     .mjs            1 files        14 lines

## Status

The project is under active development and its source code is not public. This repository holds a selected part: the prompt corpus, the agents and their rules, and visualisation tools.

## Stack

TypeScript · Node.js · Bun · Next.js · Advanced Git (worktrees, batch integration) · LLM APIs (Anthropic, NVIDIA NIM, OpenAI-compatible) · Ollama · Python · NetworkX

## License

All rights reserved. The texts, the structure of the prompt corpus (its axis taxonomy, the layout of each piece and the contract schema) and the corpus as a database are protected. You may view and study individual pieces; reproducing or reimplementing the structure, extracting the corpus, and text and data mining for machine learning are not permitted. See [`LICENSE`](LICENSE).

## Contact

