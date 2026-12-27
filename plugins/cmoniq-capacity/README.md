<!-- generated: cmoniq-plugins -->
# Cmoniq Quota Efficiency

**Do more before AI subscription limits hit: cache-aware context pruning and live quota tracking (squirrelevant + quotapus).**

Prune repeated file reads from long chats with lossless recall by ID, while tracking your 5-hour and weekly subscription room live through one local gateway. Works additively with Claude Code, OpenCode, Antigravity, and Codex under `Apache-2.0` open source with zero hidden config rewrites and one-command uninstall.

## Install

### Claude Code

```text
/plugin install cmoniq-capacity --marketplace cmoniq/cmoniq-plugins
```

### Google Antigravity

```bash
agy plugin install https://github.com/cmoniq/cmoniq-plugins/tree/main/plugins/cmoniq-capacity
```

### Portable Skills (`skills.sh`, Codex, Cursor, OpenCode, ClawHub)

```bash
npx skills add cmoniq/cmoniq-plugins --skill cmoniq-capacity
```

## Included Cmoniq CLIs

- **`squirrelevant`** (`@cmoniq/cmoniq-squirrelevant`): Cache-aware context pruning proxy
- **`quotapus`** (`@cmoniq/cmoniq-quotapus`): Use every drop of your AI subscription room

## Strategy 1 Onboarding (0 Bundled MCP Servers)

This pack intentionally ships **0 bundled MCP servers**.
- **Read-only self-silencing `SessionStart` hook:** checks your local Cmoniq tools registry in `<20 ms` and drops to `{}` (0 tokens) once `squirrelevant` and `quotapus` are installed (mute anytime with `CMONIQ_NO_ONBOARDING_HINT=1`).
- **Slash commands:** `/setup`, `/status`, `/update`, and `/uninstall` delegate cleanly to `wotter` / `cmoniq` (`wotter plan install capacity` -> `wotter apply`).
- **Optional singleton `wotter mcp`:** add `io.github.cmoniq/wotter` once globally for 5-tool plan/apply/update management with zero per-pack MCP bloat.

## Which Cmoniq pack do I need?

Every pack is free, local, `Apache-2.0`, ships **0 bundled MCP servers**, and maps 1-to-1 to `https://cmoniq.eu/#setup`. Start with `cmoniq-core` unless you already know the exact problem you want to solve (`/plugin marketplace add cmoniq/cmoniq-plugins`):

| Pack plugin | Best for | Included CLIs |
| :--- | :--- | :--- |
| `cmoniq-core` | Start here: keep your coding agent on task with request contracts & paced rules | `rattorney`, `rizzstructions` |
| `cmoniq-alignment` | Tie every coding-agent change back to specs, code, and test evidence | `rattorney`, `rizzstructions`, `reqcoon` |
| **`cmoniq-capacity` (this pack)** | Stretch AI subscription limits with context pruning & live quota visibility | `squirrelevant`, `quotapus` |
| `cmoniq-diagnosis` | Explain why a coding-agent run failed in seconds via read-only traces | `tracehound`, `rattorney` |
| `cmoniq-full` | All 9 free local Apache-2.0 Cmoniq CLIs in one complete pack | `rattorney`, `rizzstructions`, `reqcoon`, `squirrelevant`, `quotapus`, `tracehound`, `reqflect`, `converseal`, `wotter` |
| `cmoniq-discover` | Not sure yet? Read-only chooser that picks the smallest Cmoniq pack | Read-only chooser |

## Honest Limits & Privacy

- Cmoniq catches forgotten steps and skipped checks, not flawed human judgement.
- Everything runs locally under `Apache-2.0`. No telemetry is sent unless you explicitly opt in.
- Site & pack guide: https://cmoniq.eu/#setup · Install contracts: https://cmoniq.eu/install/ · Contact: simon@cmoniq.eu
<!-- /generated -->
