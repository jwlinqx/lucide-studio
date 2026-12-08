---
name: write-rules-wip-local
description: "Rules for writing to memory/wip/ and memory/local/ (both git-ignored) once a note has passed the write gate: one file plus one hub line, the concurrency guard, promotion, and retiring."
metadata:
  node_type: memory
  type: feedback
---

Applies once the write gate ([[memory-write-gate]], imported by `CLAUDE.md`) has passed a note and routed it to `memory/wip/` or `memory/local/` (2026-12-01). For `global/`, use [[write-rules-global]] instead. Both folders are git-ignored, so no `git status` check applies and git will not show another session's edit; the concurrency guard below does that job.

**What goes where.**

- `wip/`: in-flux project state. "X is WIP", "Y is half built", open items, and proposals not yet ratified. Write these to `memory/wip/<slug>.md` and add a line to `memory/wip/WIP.md`. Never add them to `MEMORY.md`. Read a wip file only when a task touches its topic.
- `local/`: anything not meant for other people. The user's own working context, capacity and staffing notes, notes about named colleagues, and setup that only applies to one machine. Write it to `memory/local/<slug>.md` and add a line to `memory/local/LOCAL.md`.

**Concurrency guard.** Other sessions write `wip/` files and `wip/WIP.md` too. Before writing either: (a) check the file's mtime (`stat` on the file under `memory/wip/` or `memory/local/`); if it changed in the last ~10 minutes, assume another session is mid-edit, re-read it fresh and ask before writing; (b) re-read immediately before the write, never write from a copy read earlier in the session; (c) edit `WIP.md` and `LOCAL.md` with a targeted line insert or replace, never a whole-file rewrite, so two sessions adding lines don't clobber each other; (d) after writing, re-read once and confirm your change and any lines you didn't author are both present. If the write dropped someone else's line, restore it.

**The write.** Update rather than append: when a fact changes, edit the sentence in place and date the revision. Cap each hub line at one line.

**Promotion.** When a WIP item settles into a durable decision, promote the decision (not the history) to a hub or `global/` file under [[write-rules-global]], then retire the wip file.

**Retiring** (ruled 2026-12-02; the old `memory-cleanup.sh` sweep is retired). For a `wip/` note, remove its line from `WIP.md` and, in the same step, move the file to `memory/wip/archive/` with a date prefix (`YYYY-MM-DD-<name>.md`); it is kept, not deleted. For a `local/` note, remove its line from `LOCAL.md` and move the file to `_to_delete/` at the repo root, keeping its relative path; the user approves that list at the end of the task. `archive/` is never indexed or loaded; read it only if a task needs the history of a finished item.

**Length check.** The length check in [[write-rules-global]] applies here too.
