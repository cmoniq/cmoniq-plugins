---
name: cmoniq-diagnosis
description: Install, verify, or uninstall the Cmoniq Diagnosis pack (tracehound + rattorney) to inspect failed agent sessions read-only across tools.
license: Apache-2.0
---

# Cmoniq Diagnosis

Read one cross-tool timeline of warnings and events alongside what the agent was asked to do and what it verified — strictly read-only, with zero-PII export.

## Safety Invariants

- **Works with the setup you have:** Keep using Claude Code, OpenCode, Antigravity, or Codex. Tools wire in additively and back up any routed config before changing it.
- **Easy to keep up to date:** Verify every tool locally with doctor --json or check, and update via npm when you’re ready — zero hand-edited config sprawl.
- **One command removes it:** Run `<tool>` uninstall to restore editor wiring and hooks, or npm uninstall -g for standalone CLIs. Your local data stays on disk.
- **Preflight first:** Verify `node --version` is **Node.js >= 22** and `npm prefix -g` is writable before installing.
- **Preview first:** Run `<tool> init` without `--yes` (or `<tool> ide mcp plan`) when the developer wants to inspect planned writes first.
- **Never pass `--purge` or `--force`** unless the developer explicitly asks to remove local data or overwrite an existing playbook.
- **Read-only verification:** Use `--json` diagnostics to inspect health without mutating files.

## 1. Preflight, Install & Initialize

```bash
node --version
(test -w "$(npm prefix -g)" || test -w "$(npm prefix -g)/lib/node_modules") && echo "NPM_PREFIX_WRITABLE=yes" || echo "NPM_PREFIX_WRITABLE=no"
npm install -g @cmoniq/cmoniq-tracehound @cmoniq/cmoniq-rattorney
rattorney init --yes
```

## 2. Verify (Read-Only)

```bash
tracehound runs --json && tracehound summary --json && tracehound export-diagnostics --anonymized --json
rattorney --version && rattorney doctor --json
```

## 3. Opt-In Canonical MCP & Settings Wiring (Wait for Approval)

Only after Step 2 passes, offer to preview and wire canonical global MCP servers and IDE permissions once (no duplicate plugin MCPs):

```bash
rattorney ide mcp plan && rattorney ide mcp wire
rattorney ide settings plan && rattorney ide settings approve
```

## 4. Reload IDE & Smoke Check

- Newly installed `cmoniq-ide-adapter` hooks and wired MCP servers take effect on the **next session** (or after running `/mcp` / reloading the IDE).
- Once verified, Cmoniq runs natively across all detected IDEs. Keeping or uninstalling this marketplace plugin afterward leaves your installation intact with zero duplicate MCP servers.

## 5. Clean Undo

```bash
rattorney uninstall
tracehound uninstall
```

## Pack Tool Reference

| Tool | npm Package | Read-only verify | Clean undo |
| :--- | :--- | :--- | :--- |
| `tracehound` | `@cmoniq/cmoniq-tracehound` | `tracehound runs --json && tracehound summary --json && tracehound export-diagnostics --anonymized --json` | `tracehound uninstall` |
| `rattorney` | `@cmoniq/cmoniq-rattorney` | `rattorney --version && rattorney doctor --json` | `rattorney uninstall` |

Install contract: `https://cmoniq.eu/install/bundle-diagnosis.md` · Full pack guide: `https://cmoniq.eu/#setup`.
