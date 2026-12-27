---
description: Preview and cleanly uninstall Cmoniq Quota Efficiency via wotter (preserving user data by default)
---

# Uninstall Cmoniq Quota Efficiency

Cleanly remove Cmoniq Quota Efficiency (`squirrelevant`, `quotapus`) with explicit confirmation:

1. Run `wotter plan uninstall capacity --json` to preview the exact packages and hook registrations to remove.
2. Present the plan and ask for explicit approval. Never pass `--purge` or `--force` unless the developer explicitly asks to delete local stores/configs.
3. After approval, run `wotter apply <planId> --hash <planHash> --json` and confirm editor settings stayed intact.
