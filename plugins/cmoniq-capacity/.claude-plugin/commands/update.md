---
description: Preview and apply safe updates for Cmoniq Quota Efficiency via wotter
---

# Update Cmoniq Quota Efficiency

Check for and apply updates safely with explicit developer approval:

1. Run `wotter status --check-updates --json` to inspect current vs. latest npm versions.
2. If updates are available, run `wotter plan update --json` and show the exact steps, versions, and rollback commands.
3. Wait for explicit developer approval, then run `wotter apply <planId> --hash <planHash> --json`.
4. Surface any stale IDE-owned MCP server reload notice so updated stdio binaries take effect.
