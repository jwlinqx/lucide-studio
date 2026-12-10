# Manifold Icon Studio (lucide-studio fork)

This repo is a fork of lucide-studio (`jwlinqx/lucide-studio`). The plan of record is `docs/fill-modes-plan.md`. Design law is defined in the Manifold repo's `CLAUDE.md`.

## Memory

- The long-form notes live in `memory/global/`, grouped in subfolders by topic, and are shared through git (set up 2026-12-07, on the Manifold repo's layout). The hub, `memory/MEMORY.md`, is imported here so its routing loads with this file; paths inside it are relative to `memory/`. @memory/MEMORY.md
- The write gate applies before any note is written. It is imported here, and it names the write rules to follow for each folder. @memory/global/write-rules/memory-write-gate.md
- The expert problem-solving rule is imported here so it is always loaded (2026-12-07): root cause, the solution that makes the fewest assumptions (Occam's razor), a way to grow it later, what is needed, then the full proposal. @memory/global/hard-rules/expert-problem-solving.md
- The consistency rule is imported here so it is always loaded (2026-12-08): improvement comes first, and consistency with how things are already coded, named, and styled is second only to it. @memory/global/hard-rules/consistency.md
- Three things are git-ignored and stay on one machine: `memory/wip/` (in-flux project state, hub `WIP.md`), `memory/local/` (local-only notes, hub `LOCAL.md`), and `CLAUDE.local.md` at the repo root (the local entry point, which imports both hubs).
- Follow `CLAUDE.local.md`. Claude Code loads it beside this file; any other session reads it first.
- Retiring a note (2026-12-02): remove its hub line and move the file in the same step. A `memory/wip/` note goes to `memory/wip/archive/` with a date prefix and is kept. A `memory/global/` or `memory/local/` note goes to `_to_delete/` at the repo root. Never delete a note yourself.
- If `CLAUDE.local.md`, `memory/wip/WIP.md`, or `memory/local/LOCAL.md` does not exist, create the missing ones before other work, with their folders. A new hub holds one heading line, `# WIP index` or `# Local index`. `CLAUDE.local.md` holds exactly the text below. Never commit any of them.

```text
# Local memory (git-ignored, this machine only)

- In-flux project state lives in `memory/wip/`. Its hub is imported here; paths inside it are relative to `memory/wip/`. When a wip note is finished, remove its line from the hub and move the file to `memory/wip/archive/` with a date prefix; it is kept, never deleted, and never loaded. @memory/wip/WIP.md
- Local-only notes live in `memory/local/`. Their hub is imported here; paths inside it are relative to `memory/local/`. When a local note is retired, remove its line from the hub and move the file to `_to_delete/` at the repo root. @memory/local/LOCAL.md
- Nothing in either folder is committed, and nothing in them is a standing rule for anyone else.
```

## Commits

- Commit messages carry no AI attribution (2026-12-03): no `Co-Authored-By` trailer and no session link, whatever the session's own default says.
