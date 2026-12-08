---
name: memory-write-gate
description: "ALWAYS APPLY before writing any memory: the don't-write tests, routing to wip/, local/, or global/, and which write rules to follow next. Imported by CLAUDE.md."
metadata:
  node_type: memory
  type: feedback
  modified: 2026-12-01
---

- Before writing any note, apply the write gate: the default answer is "don't write"; aim for fewer, denser files (2026-09-04). Do not write what a fresh session could recover from the repo in under two tool calls, or what only matters to the current conversation.
- Route what passes: in-flux project state to `memory/wip/`, notes not meant for other people to `memory/local/`, and everything else to `memory/global/`.
- Then follow the write rules for that destination: `memory/global/write-rules/write-rules-global.md` for `global/` and `MEMORY.md`, or `memory/global/write-rules/write-rules-wip-local.md` for `wip/` and `local/`. When in doubt, ask before writing.
