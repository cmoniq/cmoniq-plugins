---
description: Preview and cleanly uninstall Cmoniq Alignment via wotter (preserving user data by default)
---

# Uninstall Cmoniq Alignment

Cleanly remove Cmoniq Alignment (`rattorney`, `rizzstructions`, `reqcoon`) with explicit confirmation:

1. Run `wotter plan uninstall alignment --json` to preview the exact packages and hook registrations to remove.
2. Present the plan and ask for explicit approval. Never pass `--purge` or `--force` unless the developer explicitly asks to delete local stores/configs.
3. After approval, run `wotter apply <planId> --hash <planHash> --json` and confirm editor settings stayed intact.
