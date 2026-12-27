---
name: discover-cmoniq
description: Read-only chooser that matches a developer coding-agent problem to the smallest free, local Apache-2.0 Cmoniq pack or CLI without installing anything before approval.
license: Apache-2.0
---

# Discover Cmoniq

Use this skill when a developer asks which Cmoniq pack fits their workflow, wants to evaluate Cmoniq before installing anything, or asks how the tools cooperate.

## Safety Invariants

- **Read-only only:** Do not install packages, run `init`, or modify editor files until the developer explicitly picks a pack or tool.
- **Honest fit:** If none of the tools match the developer's need, say so plainly and install nothing.
- **Respect previews:** Tools marked Preview (`comingSoon`) are not published on npm yet — explain what they do without trying to install them.

## Free Packs (Recommended Entry Points)

When starting fresh, recommend **`cmoniq-core`** (`rattorney` + `rizzstructions`) rather than one isolated tool:

| Pack plugin | Included CLIs | Solves |
| :--- | :--- | :--- |
| `cmoniq-core` | `rattorney` + `rizzstructions` | Start here: keep your coding agent on task with request contracts & paced rules |
| `cmoniq-alignment` | `rattorney` + `rizzstructions` + `reqcoon` | Tie every coding-agent change back to specs, code, and test evidence |
| `cmoniq-capacity` | `squirrelevant` + `quotapus` | Stretch AI subscription limits with context pruning & live quota visibility |
| `cmoniq-diagnosis` | `tracehound` + `rattorney` | Explain why a coding-agent run failed in seconds via read-only traces |
| `cmoniq-full` | `rattorney` + `rizzstructions` + `reqcoon` + `squirrelevant` + `quotapus` + `tracehound` + `reqflect` + `converseal` + `wotter` | All 9 free local Apache-2.0 Cmoniq CLIs in one complete pack |

## Problem-to-Tool Routing

| Developer question | Recommended tools (smallest relevant first) |
| :--- | :--- |
| My agent builds the wrong thing. | `rattorney`, `rizzstructions`, `reqcoon` |
| I don’t get enough done with my subscriptions. | `squirrelevant`, `quotapus`, `taskybara` |
| I’ve lost track of which features actually work. | `reqcoon`, `reqoncile`, `reqflect` |
| I keep repeating the same instructions. | `rizzstructions`, `tracehound` |
| A run failed and I can’t tell why. | `tracehound`, `rattorney` |
| Can I verify a coding fixture offline? | `benchhound` |

## Published Free CLIs (9 packages, Apache-2.0)

| Tool | npm Package | Purpose |
| :--- | :--- | :--- |
| `rizzstructions` | `@cmoniq/cmoniq-rizzstructions` | Just-in-time agent instructions, playbooks, and craft domains |
| `rattorney` | `@cmoniq/cmoniq-rattorney` | Request contracts, tasks, memories, and worktree landing |
| `tracehound` | `@cmoniq/cmoniq-tracehound` | Read-only unified session & cross-tool trace inspector |
| `squirrelevant` | `@cmoniq/cmoniq-squirrelevant` | Cache-aware context pruning proxy |
| `reqcoon` | `@cmoniq/cmoniq-reqcoon` | Local-first requirement traceability and drift detection |
| `reqflect` | `@cmoniq/cmoniq-reqflect` | In-context requirement lookup, human review, and proposal handoff |
| `quotapus` | `@cmoniq/cmoniq-quotapus` | Use every drop of your AI subscription room |
| `converseal` | `@cmoniq/cmoniq-converseal` | One sealed window for two people and their coding agents |
| `wotter` | `@cmoniq/cmoniq-wotter` | Local control plane, installer, and version updater for Cmoniq packs and services |

## Preview Tools (Coming Soon — Do Not Install)

| Tool | Tier | Planned role |
| :--- | :--- | :--- |
| `reqoncile` | Pro preview | LLM-assisted requirement-to-implementation audit engine |
| `taskybara` | Pro preview | Unattended overnight batch runner for coding agents |
| `benchhound` | Free preview | Deterministic offline fixture verifier and reqcoon benchmark recorder |

Once the developer picks a pack, use that pack's skill (`cmoniq-core`, `cmoniq-alignment`, `cmoniq-capacity`, `cmoniq-diagnosis`, or `cmoniq-full`) or fetch `https://cmoniq.eu/install/` (agent index: `https://cmoniq.eu/llms.txt`).
