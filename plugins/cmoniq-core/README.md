<!-- generated: cmoniq-plugins -->
# Cmoniq Core

**Start here: keep your coding agent on the task you gave it with request contracts and phase-paced rules (rattorney + rizzstructions).**

Every request becomes a verified checklist before the first edit, and the matching project rules are injected exactly when the active step needs them — no wall of rules at turn one. Works additively with Claude Code, OpenCode, Antigravity, and Codex under `Apache-2.0` open source with zero hidden config rewrites and one-command uninstall.

## Install

### Claude Code

```text
/plugin install cmoniq-core --marketplace cmoniq/cmoniq-plugins
```

### Google Antigravity

```bash
agy plugin install https://github.com/cmoniq/cmoniq-plugins/tree/main/plugins/cmoniq-core
```

### Portable Skills (`skills.sh`, Codex, Cursor, OpenCode, ClawHub)

```bash
npx skills add cmoniq/cmoniq-plugins --skill cmoniq-core
```

## Included Cmoniq CLIs

- **`rattorney`** (`@cmoniq/cmoniq-rattorney`): Request contracts, tasks, memories, and worktree landing
- **`rizzstructions`** (`@cmoniq/cmoniq-rizzstructions`): Just-in-time agent instructions, playbooks, and craft domains

## Bundled Local Stdio MCP Servers (`mcp_config.json`)

Requires **Node.js >= 22**. Only the MCP servers belonging to this pack are loaded:

| Server | Command | Role |
| :--- | :--- | :--- |
| `rattorney` | `npx -y @cmoniq/cmoniq-rattorney mcp` | Request contracts, tasks, memories, and worktree landing |
| `rizzstructions` | `npx -y @cmoniq/cmoniq-rizzstructions mcp` | Just-in-time agent instructions, playbooks, and craft domains |

## Which Cmoniq pack do I need?

Every pack is free, local, `Apache-2.0`, and maps 1-to-1 to `https://cmoniq.eu/#setup`. Start with `cmoniq-core` unless you already know the exact problem you want to solve (`/plugin marketplace add cmoniq/cmoniq-plugins`):

| Pack plugin | Best for | Included CLIs | Bundled MCP servers |
| :--- | :--- | :--- | :--- |
| **`cmoniq-core` (this pack)** | Start here: keep your coding agent on task with request contracts & paced rules | `rattorney`, `rizzstructions` | 2 MCP (`rattorney`, `rizzstructions`) |
| `cmoniq-align` | Tie every coding-agent change back to specs, code, and test evidence | `rattorney`, `rizzstructions`, `reqcoon` | 3 MCP (`rattorney`, `rizzstructions`, `reqcoon`) |
| `cmoniq-capacity` | Stretch AI subscription limits with context pruning & live quota visibility | `squirrelevant`, `quotapus` | 0 MCP (skills only) |
| `cmoniq-diagnosis` | Explain why a coding-agent run failed in seconds via read-only traces | `tracehound`, `rattorney` | 1 MCP (`rattorney`) |
| `cmoniq-full` | All 8 free local Apache-2.0 Cmoniq CLIs in one complete pack | `rattorney`, `rizzstructions`, `reqcoon`, `squirrelevant`, `quotapus`, `tracehound`, `reqflect`, `converseal` | 3 MCP (`rattorney`, `rizzstructions`, `reqcoon`) |
| `cmoniq-discover` | Not sure yet? Read-only chooser that picks the smallest Cmoniq pack | Read-only chooser | 0 MCP (skills only) |

## Honest Limits & Privacy

- Cmoniq catches forgotten steps and skipped checks, not flawed human judgement.
- Everything runs locally under `Apache-2.0`. No telemetry is sent unless you explicitly opt in.
- Site & pack guide: https://cmoniq.eu/#setup · Install contracts: https://cmoniq.eu/install/ · Contact: simon@cmoniq.eu
<!-- /generated -->
