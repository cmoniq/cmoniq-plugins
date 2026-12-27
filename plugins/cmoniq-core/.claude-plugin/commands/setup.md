---
description: Guided preview-and-apply setup for Cmoniq Core via wotter/cmoniq
---

# Set Up Cmoniq Core

Guide the developer through additive, verifiable setup of Cmoniq Core (`rattorney`, `rizzstructions`) using `wotter` (also callable as `cmoniq`).

## Steps

1. **Ensure `wotter` is available (preflight first):** Check `node --version` (Node.js >= 22) and `command -v wotter`. If `wotter` is missing, confirm `npm prefix -g` is writable and ask before running `npm install -g @cmoniq/cmoniq-wotter`.
2. **Generate a read-only plan first:** Run `wotter plan install core --json` (never mutate before showing the plan).
3. **Present the plan & wait for approval:** Show the developer the packages to install, touched paths, editor-settings SHA-256 baseline, rollback commands, and `planId` + `planHash`.
4. **Apply only after explicit approval:** Run `wotter apply <planId> --hash <planHash> --json` and report the verified `doctor --json` result.
5. **Optional canonical MCP & settings wiring:** Only if the developer approves, run `wotter plan install core --wire-mcp --approve-settings --json` and apply after review (never bundle duplicate plugin MCPs).
6. **Reference:** For manual contracts without `wotter`, see `https://cmoniq.eu/install/bundle-core.md`.
