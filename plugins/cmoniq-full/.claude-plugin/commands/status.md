---
description: Read-only status, health, and update check for Cmoniq Full Free
---

# Cmoniq Full Free Status (Read-Only)

Run read-only diagnostics without modifying any files:

1. Run `wotter status --check-updates --json` and `wotter doctor --json`.
2. Report the health of `rattorney`, `rizzstructions`, `reqcoon`, `squirrelevant`, `quotapus`, `tracehound`, `reqflect`, `converseal`, `wotter`, available npm updates, daemon health, and any stale IDE-owned MCP process warning (naming the owning IDE PID if a reload is needed).
3. If `wotter serve` is running locally, mention the read-only Service Cockpit URL (`http://127.0.0.1:4176`).
