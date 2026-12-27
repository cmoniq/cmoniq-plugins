<!-- generated: cmoniq-plugins -->
# Cmoniq Plugins & Agent Skills Marketplace

**Did your agent build what you asked for? Zero setup friction.**

Cmoniq’s core CLIs are free, local, open source tools. They keep your coding agent on the task you gave it and show you what it checked. Works additively with Claude Code, OpenCode, Antigravity, and Codex under `Apache-2.0` open source — modular by pack so you only load the MCP servers and skills you actually want.

## Which Cmoniq pack do I need?

Every pack is free, local, `Apache-2.0`, and maps 1-to-1 to `https://cmoniq.eu/#setup`. Start with `cmoniq-core` unless you already know the exact problem you want to solve (`/plugin marketplace add cmoniq/cmoniq-plugins`):

| Pack plugin | Best for | Included CLIs | Bundled MCP servers |
| :--- | :--- | :--- | :--- |
| `cmoniq-core` | Start here: keep your coding agent on task with request contracts & paced rules | `rattorney`, `rizzstructions` | 2 MCP (`rattorney`, `rizzstructions`) |
| `cmoniq-align` | Tie every coding-agent change back to specs, code, and test evidence | `rattorney`, `rizzstructions`, `reqcoon` | 3 MCP (`rattorney`, `rizzstructions`, `reqcoon`) |
| `cmoniq-capacity` | Stretch AI subscription limits with context pruning & live quota visibility | `squirrelevant`, `quotapus` | 0 MCP (skills only) |
| `cmoniq-diagnosis` | Explain why a coding-agent run failed in seconds via read-only traces | `tracehound`, `rattorney` | 1 MCP (`rattorney`) |
| `cmoniq-full` | All 8 free local Apache-2.0 Cmoniq CLIs in one complete pack | `rattorney`, `rizzstructions`, `reqcoon`, `squirrelevant`, `quotapus`, `tracehound`, `reqflect`, `converseal` | 3 MCP (`rattorney`, `rizzstructions`, `reqcoon`) |
| `cmoniq-discover` | Not sure yet? Read-only chooser that picks the smallest Cmoniq pack | Read-only chooser | 0 MCP (skills only) |

## Quick Install

### Claude Code (pick one pack)

```text
/plugin install cmoniq-core --marketplace cmoniq/cmoniq-plugins
```

### Portable Skills (`skills.sh`, Codex, Cursor, OpenCode, ClawHub)

```bash
npx skills add cmoniq/cmoniq-plugins
```

## All Pack Install Commands

| Plugin | Claude Code | Google Antigravity |
| :--- | :--- | :--- |
| `cmoniq-core` | `/plugin install cmoniq-core --marketplace cmoniq/cmoniq-plugins` | `agy plugin install https://github.com/cmoniq/cmoniq-plugins/tree/main/plugins/cmoniq-core` |
| `cmoniq-align` | `/plugin install cmoniq-align --marketplace cmoniq/cmoniq-plugins` | `agy plugin install https://github.com/cmoniq/cmoniq-plugins/tree/main/plugins/cmoniq-align` |
| `cmoniq-capacity` | `/plugin install cmoniq-capacity --marketplace cmoniq/cmoniq-plugins` | `agy plugin install https://github.com/cmoniq/cmoniq-plugins/tree/main/plugins/cmoniq-capacity` |
| `cmoniq-diagnosis` | `/plugin install cmoniq-diagnosis --marketplace cmoniq/cmoniq-plugins` | `agy plugin install https://github.com/cmoniq/cmoniq-plugins/tree/main/plugins/cmoniq-diagnosis` |
| `cmoniq-full` | `/plugin install cmoniq-full --marketplace cmoniq/cmoniq-plugins` | `agy plugin install https://github.com/cmoniq/cmoniq-plugins/tree/main/plugins/cmoniq-full` |
| `cmoniq-discover` | `/plugin install cmoniq-discover --marketplace cmoniq/cmoniq-plugins` | `agy plugin install https://github.com/cmoniq/cmoniq-plugins/tree/main/plugins/cmoniq-discover` |

## Honest Limits & Privacy

- Cmoniq keeps requests, rules, requirements, and verification evidence visible; it catches forgotten steps and skipped checks, not flawed human judgement.
- Everything runs locally under `Apache-2.0`. No telemetry is sent unless you explicitly opt in.
- Site & interactive pack chooser: https://cmoniq.eu/#setup · Agent guide: https://cmoniq.eu/llms.txt · Source org: https://github.com/cmoniq · Contact: simon@cmoniq.eu
<!-- /generated -->
