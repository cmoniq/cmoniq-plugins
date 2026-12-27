---
name: cmoniq-capacity
description: Set up, check status, update, or uninstall the Cmoniq Quota Efficiency pack (squirrelevant + quotapus) via wotter/cmoniq for cache-aware context pruning and local quota tracking.
license: Apache-2.0
---

# Cmoniq Quota Efficiency

Prune repeated file reads from long chats with lossless recall by ID, while tracking your 5-hour and weekly subscription room live through one local gateway.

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
wotter plan install capacity --json
wotter apply <planId> --hash <planHash> --json
```

<details>
<summary>Direct CLI commands without wotter</summary>

```bash
(test -w "$(npm prefix -g)" || test -w "$(npm prefix -g)/lib/node_modules") && echo "NPM_PREFIX_WRITABLE=yes" || echo "NPM_PREFIX_WRITABLE=no"
npm install -g @cmoniq/cmoniq-squirrelevant @cmoniq/cmoniq-quotapus
squirrelevant init --yes
```

</details>

## 2. Verify (Read-Only)

```bash
wotter status --check-updates --json && wotter doctor --json
squirrelevant check --json && squirrelevant doctor --json
quotapus --version && quotapus check && quotapus limits --json
```

## 3. Reload IDE & Smoke Check

- Newly installed `cmoniq-ide-adapter` hooks and wired MCP servers take effect on the **next session** (or after running `/mcp` / reloading the IDE).
- Once all pack tools are registered in your local Cmoniq tools registry, this plugin's `SessionStart` hook drops to `{}` (0 tokens). Keeping or uninstalling this marketplace plugin afterward leaves your installation intact.

## 4. Check for Updates

```bash
wotter status --check-updates --json
wotter plan update --json
wotter apply <planId> --hash <planHash> --json
```

## 5. Clean Undo

```bash
wotter plan uninstall capacity --json
wotter apply <planId> --hash <planHash> --json
# Or directly:
quotapus uninstall
squirrelevant uninstall
```

## Pack Tool Reference

| Tool | npm Package | Read-only verify | Clean undo |
| :--- | :--- | :--- | :--- |
| `squirrelevant` | `@cmoniq/cmoniq-squirrelevant` | `squirrelevant check --json && squirrelevant doctor --json` | `squirrelevant uninstall` |
| `quotapus` | `@cmoniq/cmoniq-quotapus` | `quotapus --version && quotapus check && quotapus limits --json` | `quotapus uninstall` |

Install contract: `https://cmoniq.eu/install/bundle-capacity.md` · Full pack guide: `https://cmoniq.eu/#setup`.
