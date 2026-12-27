---
name: cmoniq-full
description: Install, verify, or uninstall the complete Cmoniq Full Free pack covering all 8 published Apache-2.0 coding-agent CLIs.
license: Apache-2.0
---

# Cmoniq Full Free

All 8 published CLIs in one pack: contract checks, paced rules, requirement tracking, in-app spec review (reqflect), cache-aware pruning, live quota visibility, unified traces, and a sealed window for getting help from a friend — still removable one command at a time.

## Safety Invariants

- **Works with the setup you have:** Keep using Claude Code, OpenCode, Antigravity, or Codex. Tools wire in additively and back up any routed config before changing it.
- **Easy to keep up to date:** Verify every tool locally with doctor --json or check, and update via npm when you’re ready — zero hand-edited config sprawl.
- **One command removes it:** Run `<tool>` uninstall to restore editor wiring and hooks, or npm uninstall -g for standalone CLIs. Your local data stays on disk.
- **Prerequisite:** Verify `node --version` is **Node.js >= 22** before installing.
- **Preview first:** Run `<tool> init --json` without `--yes` when the developer wants to inspect planned writes first.
- **Never pass `--purge` or `--force`** unless the developer explicitly asks to remove local data or overwrite an existing playbook.
- **Read-only verification:** Use `--json` diagnostics to inspect health without mutating files.

## 1. Install & Initialize

```bash
node --version
npm install -g @cmoniq/cmoniq-rattorney @cmoniq/cmoniq-rizzstructions @cmoniq/cmoniq-reqcoon @cmoniq/cmoniq-squirrelevant @cmoniq/cmoniq-quotapus @cmoniq/cmoniq-tracehound @cmoniq/cmoniq-reqflect @cmoniq/cmoniq-converseal
rattorney init --yes --json
rizzstructions init --yes --json
reqcoon init --yes --json
squirrelevant init --yes --json
rizzstructions adopt rattorney
rizzstructions adopt reqcoon
rizzstructions adopt squirrelevant
rizzstructions adopt quotapus
rizzstructions adopt tracehound
rizzstructions adopt reqflect
```

## 2. Verify (Read-Only)

```bash
rattorney --version && rattorney doctor --json
rizzstructions --version && rizzstructions doctor --json
reqcoon --version && reqcoon report --json
squirrelevant check --json && squirrelevant doctor --json
quotapus --version && quotapus check && quotapus limits --json
tracehound runs --json && tracehound summary --json && tracehound export-diagnostics --anonymized --json
reqflect version && reqflect --help
converseal --version && converseal status --json
```

## 3. Clean Undo

```bash
converseal uninstall
npm uninstall -g @cmoniq/cmoniq-reqflect
tracehound uninstall
quotapus uninstall
squirrelevant uninstall
reqcoon uninstall
rizzstructions uninstall --json
rattorney uninstall
```

## Pack Tool Reference

| Tool | npm Package | Read-only verify | Clean undo |
| :--- | :--- | :--- | :--- |
| `rattorney` | `@cmoniq/cmoniq-rattorney` | `rattorney --version && rattorney doctor --json` | `rattorney uninstall` |
| `rizzstructions` | `@cmoniq/cmoniq-rizzstructions` | `rizzstructions --version && rizzstructions doctor --json` | `rizzstructions uninstall --json` |
| `reqcoon` | `@cmoniq/cmoniq-reqcoon` | `reqcoon --version && reqcoon report --json` | `reqcoon uninstall` |
| `squirrelevant` | `@cmoniq/cmoniq-squirrelevant` | `squirrelevant check --json && squirrelevant doctor --json` | `squirrelevant uninstall` |
| `quotapus` | `@cmoniq/cmoniq-quotapus` | `quotapus --version && quotapus check && quotapus limits --json` | `quotapus uninstall` |
| `tracehound` | `@cmoniq/cmoniq-tracehound` | `tracehound runs --json && tracehound summary --json && tracehound export-diagnostics --anonymized --json` | `tracehound uninstall` |
| `reqflect` | `@cmoniq/cmoniq-reqflect` | `reqflect version && reqflect --help` | `npm uninstall -g @cmoniq/cmoniq-reqflect` |
| `converseal` | `@cmoniq/cmoniq-converseal` | `converseal --version && converseal status --json` | `converseal uninstall` |

## Bundled Stdio MCP Servers

- **`rattorney`** (`@cmoniq/cmoniq-rattorney`): Request contracts, tasks, memories, and worktree landing — `npx -y @cmoniq/cmoniq-rattorney mcp`
- **`rizzstructions`** (`@cmoniq/cmoniq-rizzstructions`): Just-in-time agent instructions, playbooks, and craft domains — `npx -y @cmoniq/cmoniq-rizzstructions mcp`
- **`reqcoon`** (`@cmoniq/cmoniq-reqcoon`): Local-first requirement traceability and drift detection — `npx -y @cmoniq/cmoniq-reqcoon mcp --readonly`

Install contract: `https://cmoniq.eu/install/bundle-full-suite.md` · Full pack guide: `https://cmoniq.eu/#setup`.
