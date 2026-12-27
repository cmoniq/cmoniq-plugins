---
description: Read-only status and update check for installed local Cmoniq tools
---

# Cmoniq Status (Read-Only)

Inspect installed local Cmoniq tools without modifying any files:

1. If `wotter` is on `PATH`, run `wotter status --check-updates --json` and `wotter doctor --json`.
2. Report installed versions, available npm updates, daemon health, and any stale IDE-owned MCP process reload warning.
3. If `wotter` is not installed yet, inspect your local Cmoniq tools registry read-only and tell the developer they can install `@cmoniq/cmoniq-wotter` for unified status and updates.
