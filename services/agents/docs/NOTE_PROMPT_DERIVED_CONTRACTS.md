# Prompt-derived output contracts

*Technical note. Author: Alsmadi Molina Ismael. All rights reserved (see `LICENSE`).*

## The problem

In a multi-agent pipeline, every phase asks a language model for an artifact with a precise shape. The usual approach keeps two things side by side: the prompt that tells the model what to produce, and a separate schema or parser that checks what came back. Once the prompt is composed from reusable pieces (role, domain, technology, task, execution state) the two drift apart. A fragment added for one domain quietly changes the requested output, the schema is not updated, and valid output gets rejected or invalid output gets accepted.

## The approach

The output contract is not written next to the prompt. It is **derived from the prompt text itself**, from the exact text that is sent to the model.

1. **One axis owns the output.** Prompts are composed along independent axes. Only the *task* axis may declare the output format. Every other axis (role, domain, technology, state) can add knowledge, constraints or tone, but never fields of the output.
2. **The contract depends only on the phase.** Because only the task axis defines the output, the contract of a phase is invariant under any composition of the other axes. Ten domains and three technologies give thirty different prompts and one single contract.
3. **The rule is enforced twice, deterministically.** At composition time, a fragment from a non-task axis that tries to define output is rejected before any model call. A static check over the corpus enforces the same rule in development.
4. **What is sent is what is parsed.** The deterministic validator reads its contract from the composed text actually sent, not from a copy. If the composed prompt cannot provide a contract, the system falls back explicitly to the monolithic prompt of the phase. The fallback is logged with its severity, never silent.
5. **Every composed prompt has an identity.** A deterministic hash of the recipe and of the versions of its fragments identifies each prompt. Any verdict can be traced to the exact text that produced it.

## Why it matters

This is one application of the rule the whole framework rests on: **the model generates, the system decides**. Model output becomes project state only after a deterministic filter accepts it. Deriving that filter from the request removes the most common way for the filter and the request to disagree.

Unlike approaches where a declared signature generates the prompt, here the direction is inverted. The prompt is a composed, human-readable document, and the contract is read off it.

## Dates

- Deterministic contract derivation from the prompt text: present in the codebase since 2026-08-09.
- Composition by axes with the task axis as sole owner of the output: designed 2026-08-16 (commit `240b235ce`), first pushed to a GitHub repository on 2026-08-21 (server-side push record).
- The prompt corpus in `services/agents/prompts/` follows this rule: `task/` holds the output formats, and the other axes hold knowledge with their own verifiable contracts and cited sources.
