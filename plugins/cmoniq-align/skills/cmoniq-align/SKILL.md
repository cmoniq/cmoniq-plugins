---
name: cmoniq-align
description: Install, verify, or uninstall the Cmoniq Alignment pack (rattorney + rizzstructions + reqcoon) to bind agent work to requirements and drift checks.
license: Apache-2.0
---

# Cmoniq Alignment

Bind agent requests and active rules directly to your written requirements, code, and test evidence — catching stale specs and skipped checks before work lands.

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
npm install -g @cmoniq/cmoniq-rattorney @cmoniq/cmoniq-rizzstructions @cmoniq/cmoniq-reqcoon
rattorney init --yes --json
rizzstructions init --yes --json
reqcoon init --yes --json
rizzstructions adopt rattorney
rizzstructions adopt reqcoon
```

## 2. Verify (Read-Only)

```bash
rattorney --version && rattorney doctor --json
rizzstructions --version && rizzstructions doctor --json
reqcoon --version && reqcoon report --json
```

## 3. Clean Undo

```bash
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

## Bundled Stdio MCP Servers

- **`rattorney`** (`@cmoniq/cmoniq-rattorney`): Request contracts, tasks, memories, and worktree landing — `npx -y @cmoniq/cmoniq-rattorney mcp`
- **`rizzstructions`** (`@cmoniq/cmoniq-rizzstructions`): Just-in-time agent instructions, playbooks, and craft domains — `npx -y @cmoniq/cmoniq-rizzstructions mcp`
- **`reqcoon`** (`@cmoniq/cmoniq-reqcoon`): Local-first requirement traceability and drift detection — `npx -y @cmoniq/cmoniq-reqcoon mcp --readonly`

Install contract: `https://cmoniq.eu/install/bundle-alignment.md` · Full pack guide: `https://cmoniq.eu/#setup`.
