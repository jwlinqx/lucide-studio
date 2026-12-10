---
name: hard-rules
description: "Always-apply rules: never commit without permission, state-rule scope, git status, _to_delete/, subagents. Routes to the expert problem-solving, consistency, and formatting rule files."
metadata:
  node_type: memory
  type: feedback
  modified: 2026-12-08
---

This folder holds the always-apply rules. Read the hub sections below every session, then open the sibling file whose trigger matches the work.

- [[expert-problem-solving]]: when the user brings a problem (imported by `CLAUDE.md`, always loaded)
- [[consistency]]: for every change (imported by `CLAUDE.md`, always loaded)
- [[formatting-rules]]: for everything written

### Never commit without permission
Rule: never run `git commit` (or push) without the user's explicit permission in that conversation. Stage/edit files freely, stop before `git commit` and ask first.
Why: the user wants to review changes before they enter git history. Subagents break this rule even when explicitly told not to (a doc-fix subagent committed 25 files despite a hard "do NOT commit" constraint) — a prohibition in the prompt is not enough.
How to apply: run `git log --oneline -3` before and after any delegated edit pass and compare; do not trust a subagent's "no commits made" self-report. Prefer read-only audit subagents; apply edits yourself when the repo is git-tracked.

### Don't extend a stated rule to adjacent properties
Rule: when the user states a rule for one property, change only that property. Do not infer or interpolate an adjacent property from precedent in other files.
Why: the user has intent that is not derivable from precedent; guessing costs a correction round-trip and puts wrong values into a shared repo.
How to apply: make the requested change only. If an adjacent property looks like it should also change, compute what it would be under two or three readings, show the numbers side by side, and ask — don't silently apply one. Surface hard constraints (e.g. a value out of gamut, a missing grid rung) before writing, not after.

### Check git status before editing any repo file (revised 2026-09-02)
Rule: before editing any repo file, check `git status` for uncommitted changes to that file. If it is dirty from work you did not do in this session, stop and ask before touching it.
Why (the stale-copy diff trap): a re-staged/re-fetched copy of a file can silently return an earlier cached version rather than the current one on disk. Diffing your edit against that stale copy can read as "no conflict" when it's really your own stale input compared against itself — this clobbered a concurrent session's uncommitted fix once, recovered only because the other session had logged its values elsewhere.
How to apply: never conclude "no conflict" from a diff against a re-fetched/re-staged file — verify against `git show HEAD:<path>` or a fresh direct read of the actual file on disk (working-tree-only changes won't be in HEAD, so check both). Prefer a write guard keyed to the file's current mtime for any file you didn't create, and check `git log --oneline -1` plus `git status` immediately before every write batch, not just once at the start of a session.

### Never delete files mid-task; move to `_to_delete/` and ask once at the end (2026-09-04, revised 2026-09-10)
Rule: do not ask to delete files while work is in progress. Move any file slated for removal into the `_to_delete/` folder at the repo/project root instead, keep working, and ask for deletion approval once, after all work is done. When asking, name each file and what it was for.
Exactly one `_to_delete/` per repo or project, at its top level. Never create one in a subfolder. Correct: `<repo>/_to_delete/`. Wrong: `<repo>/<subfolder>/_to_delete/`. The root is the git repo root (`git rev-parse --show-toplevel`) or, for a folder that is not a git repo, the mounted project folder itself.
Why: per-file delete prompts interrupt the task flow, and a mid-task deletion can't be undone if the work later shows the file was still needed. A staging folder keeps everything recoverable until the end. Nested `_to_delete/` folders scatter the staging area so the end-of-task review misses files (ruled 2026-09-10 after nested folders appeared).
How to apply: resolve the root first, `mkdir -p <root>/_to_delete` if missing, move (don't copy) the file there preserving its original relative path as a subpath if collisions are possible (e.g. `_to_delete/src/foo/x.css`), note original location + purpose in a running list, finish the task, then present the list and wait for a yes before deleting anything. If a nested `_to_delete/` is found, fold its contents into the root one and remove the empty nested folder. Subagents inherit this rule verbatim: pass them the resolved root `_to_delete/` path in the prompt, never let them choose it, and require them to return the moved-file list (original path + purpose) so the main chat can present it at the end.
Folder-wide delete permission (ruled 2026-10-23): one Cowork `allow_cowork_file_delete` approval unlocks deletes for the whole connected folder for the rest of the task, with no further button. Reusing it is fine ONLY for files the user has approved in chat by name/list; never delete anything else under it, and say in the reply which approval a deletion relied on. Why: the user did not see a button when the 24 `_to_delete/` files went, because the earlier index.lock request had already unlocked the folder.
Sole exception (ruled 2026-09-08): a zero-byte `.git/index.lock` left behind by the Cowork sandbox's own git calls may be removed without a per-file ask. Only the main chat does it, only after all subagents have finished, only that file, and only after confirming it is empty. Clearing the lock is housekeeping; it grants no permission to commit, stage, or delete anything else.

### Subagent parallelism: only when disjoint (2026-09-10)
Rule: run subagents in parallel only when their tasks touch disjoint files and share no dependency (one does not need another's output). Otherwise run them sequentially. Read-only subagents (search, audit, verify) always qualify for parallel.
Why: concurrent edits to the same file clobber each other silently (see the stale-copy diff trap above), and a dependent task started early works from stale or missing input. The user wants the speed of parallelism where it is safe, not a blanket serial rule.
How to apply: before spawning a batch, list each subagent's write set; if any two overlap or one consumes another's result, chain them. Give every subagent the same `_to_delete/` root path and require the moved-file list back. Verify delegated edits yourself: compare `git log --oneline -3` before and after, never trust a subagent's "no commits made" (see [[hard-rules]], never commit without permission).
