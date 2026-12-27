---
name: cmoniq-full
description: Set up, check status, update, or uninstall the complete Cmoniq Full Free pack covering all 9 published Apache-2.0 coding-agent CLIs via wotter/cmoniq.
license: Apache-2.0
---

# Cmoniq Full Free

All 9 published CLIs in one pack: contract checks, paced rules, requirement tracking, in-app spec review (reqflect), cache-aware pruning, live quota visibility, unified traces, a sealed window for getting help from a friend, and the wotter control plane — still removable one command at a time.

## Safety Invariants

- **Works with the setup you have:** Keep using Claude Code, OpenCode, Antigravity, or Codex. Tools wire in additively and back up any routed config before changing it.
- **Easy to keep up to date:** Verify every tool locally with doctor --json or check, and update via npm when you’re ready — zero hand-edited config sprawl.
- **One command removes it:** Run `<tool>` uninstall to restore editor wiring and hooks, or npm uninstall -g for standalone CLIs. Your local data stays on disk.
- **Preflight & plan first:** Verify `node --version` is **Node.js >= 22**, run `wotter plan` read-only first, and wait for explicit approval before `wotter apply <planId> --hash <planHash>`.
- **Never pass `--purge` or `--force`** unless the developer explicitly asks to remove local data or overwrite an existing playbook.
- **Read-only verification:** Use `wotter status --check-updates --json` and `wotter doctor --json` to inspect health without mutating files.

## 1. Install Control Plane & Plan Pack Setup (Preferred via `wotter` / `cmoniq`)

```bash
node --version
command -v wotter || npm install -g @cmoniq/cmoniq-wotter
wotter plan install full --json
wotter apply <planId> --hash <planHash> --json
```

<details>
<summary>Direct CLI commands without wotter</summary>

```bash
(test -w "$(npm prefix -g)" || test -w "$(npm prefix -g)/lib/node_modules") && echo "NPM_PREFIX_WRITABLE=yes" || echo "NPM_PREFIX_WRITABLE=no"
npm install -g @cmoniq/cmoniq-rattorney @cmoniq/cmoniq-rizzstructions @cmoniq/cmoniq-reqcoon @cmoniq/cmoniq-squirrelevant @cmoniq/cmoniq-quotapus @cmoniq/cmoniq-tracehound @cmoniq/cmoniq-reqflect @cmoniq/cmoniq-converseal @cmoniq/cmoniq-wotter
rattorney init --yes
rizzstructions init --yes --packs simplicity-first,testing-and-reliability
reqcoon init --yes
squirrelevant init --yes
wotter init --yes
rizzstructions adopt rattorney
rizzstructions adopt reqcoon
rizzstructions adopt squirrelevant
rizzstructions adopt quotapus
rizzstructions adopt tracehound
rizzstructions adopt reqflect
rizzstructions adopt wotter
nohup rizzstructions serve >/tmp/rizzstructions.log 2>&1 &
sleep 1
```

</details>

## 2. Verify (Read-Only)

```bash
wotter status --check-updates --json && wotter doctor --json
rattorney --version && rattorney doctor --json
rizzstructions --version && rizzstructions doctor --json
reqcoon --version && reqcoon report --json
squirrelevant check --json && squirrelevant doctor --json
quotapus --version && quotapus check && quotapus limits --json
tracehound runs --json && tracehound summary --json && tracehound export-diagnostics --anonymized --json
reqflect version && reqflect --help
converseal --version && converseal status --json
wotter --version && wotter doctor --json && wotter discover --json
```

## 3. Opt-In Canonical MCP & Settings Wiring (Wait for Approval)

Only after Step 2 passes, offer to preview and wire canonical global MCP servers and IDE permissions once (zero duplicate plugin MCPs):

```bash
wotter plan install full --wire-mcp --approve-settings --json
wotter apply <planId> --hash <planHash> --json
```

## 4. Reload IDE & Smoke Check

- Newly installed `cmoniq-ide-adapter` hooks and wired MCP servers take effect on the **next session** (or after running `/mcp` / reloading the IDE).
- Once all pack tools are registered in your local Cmoniq tools registry, this plugin's `SessionStart` hook drops to `{}` (0 tokens). Keeping or uninstalling this marketplace plugin afterward leaves your installation intact.

## 5. Check for Updates

```bash
wotter status --check-updates --json
wotter plan update --json
wotter apply <planId> --hash <planHash> --json
```

## 6. Clean Undo

```bash
wotter plan uninstall full --json
wotter apply <planId> --hash <planHash> --json
# Or directly:
wotter uninstall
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
| `wotter` | `@cmoniq/cmoniq-wotter` | `wotter --version && wotter doctor --json && wotter discover --json` | `wotter uninstall` |

Install contract: `https://cmoniq.eu/install/bundle-full-suite.md` · Full pack guide: `https://cmoniq.eu/#setup`.
