<!-- generated: cmoniq-plugins -->
# Cmoniq Full Free

**All 8 free, local Apache-2.0 Cmoniq coding-agent CLIs in one pack — still removable one command at a time.**

All 8 published CLIs in one pack: contract checks, paced rules, requirement tracking, in-app spec review (reqflect), cache-aware pruning, live quota visibility, unified traces, and a sealed window for getting help from a friend — still removable one command at a time. Works additively with Claude Code, OpenCode, Antigravity, and Codex under `Apache-2.0` open source with zero hidden config rewrites and one-command uninstall.

## Install

### Claude Code

```text
/plugin install cmoniq-full --marketplace cmoniq/cmoniq-plugins
```

### Google Antigravity

```bash
agy plugin install https://github.com/cmoniq/cmoniq-plugins/tree/main/plugins/cmoniq-full
```

### Portable Skills (`skills.sh`, Codex, Cursor, OpenCode, ClawHub)

```bash
npx skills add cmoniq/cmoniq-plugins --skill cmoniq-full
```

## Included Cmoniq CLIs

- **`rattorney`** (`@cmoniq/cmoniq-rattorney`): Request contracts, tasks, memories, and worktree landing
- **`rizzstructions`** (`@cmoniq/cmoniq-rizzstructions`): Just-in-time agent instructions, playbooks, and craft domains
- **`reqcoon`** (`@cmoniq/cmoniq-reqcoon`): Local-first requirement traceability and drift detection
- **`squirrelevant`** (`@cmoniq/cmoniq-squirrelevant`): Cache-aware context pruning proxy
- **`quotapus`** (`@cmoniq/cmoniq-quotapus`): Use every drop of your AI subscription room
- **`tracehound`** (`@cmoniq/cmoniq-tracehound`): Read-only unified session & cross-tool trace inspector
- **`reqflect`** (`@cmoniq/cmoniq-reqflect`): In-context requirement lookup, human review, and proposal handoff
- **`converseal`** (`@cmoniq/cmoniq-converseal`): One sealed window for two people and their coding agents

## Bundled Local Stdio MCP Servers (`mcp_config.json`)

Requires **Node.js >= 22**. Only the MCP servers belonging to this pack are loaded:

| Server | Command | Role |
| :--- | :--- | :--- |
| `rattorney` | `npx -y @cmoniq/cmoniq-rattorney mcp` | Request contracts, tasks, memories, and worktree landing |
| `rizzstructions` | `npx -y @cmoniq/cmoniq-rizzstructions mcp` | Just-in-time agent instructions, playbooks, and craft domains |
| `reqcoon` | `npx -y @cmoniq/cmoniq-reqcoon mcp --readonly` | Local-first requirement traceability and drift detection |

## Which Cmoniq pack do I need?

Every pack is free, local, `Apache-2.0`, and maps 1-to-1 to `https://cmoniq.eu/#setup`. Start with `cmoniq-core` unless you already know the exact problem you want to solve (`/plugin marketplace add cmoniq/cmoniq-plugins`):

| Pack plugin | Best for | Included CLIs | Bundled MCP servers |
| :--- | :--- | :--- | :--- |
| `cmoniq-core` | Start here: keep your coding agent on task with request contracts & paced rules | `rattorney`, `rizzstructions` | 2 MCP (`rattorney`, `rizzstructions`) |
| `cmoniq-align` | Tie every coding-agent change back to specs, code, and test evidence | `rattorney`, `rizzstructions`, `reqcoon` | 3 MCP (`rattorney`, `rizzstructions`, `reqcoon`) |
| `cmoniq-capacity` | Stretch AI subscription limits with context pruning & live quota visibility | `squirrelevant`, `quotapus` | 0 MCP (skills only) |
| `cmoniq-diagnosis` | Explain why a coding-agent run failed in seconds via read-only traces | `tracehound`, `rattorney` | 1 MCP (`rattorney`) |
| **`cmoniq-full` (this pack)** | All 8 free local Apache-2.0 Cmoniq CLIs in one complete pack | `rattorney`, `rizzstructions`, `reqcoon`, `squirrelevant`, `quotapus`, `tracehound`, `reqflect`, `converseal` | 3 MCP (`rattorney`, `rizzstructions`, `reqcoon`) |
| `cmoniq-discover` | Not sure yet? Read-only chooser that picks the smallest Cmoniq pack | Read-only chooser | 0 MCP (skills only) |

## Honest Limits & Privacy

- Cmoniq catches forgotten steps and skipped checks, not flawed human judgement.
- Everything runs locally under `Apache-2.0`. No telemetry is sent unless you explicitly opt in.
- Site & pack guide: https://cmoniq.eu/#setup · Install contracts: https://cmoniq.eu/install/ · Contact: simon@cmoniq.eu
<!-- /generated -->
