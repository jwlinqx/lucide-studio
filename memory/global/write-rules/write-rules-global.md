---
name: write-rules-global
description: "Rules for writing to memory/global/ and MEMORY.md once a note has passed the write gate: git status first, hub before new file, feedback needs a real correction, update in place, one-line hook."
metadata:
  node_type: memory
  type: feedback
---

Applies once the write gate ([[memory-write-gate]], imported by `CLAUDE.md`) has passed a note and routed it to `memory/global/` (2026-12-01). For `wip/` and `local/`, use [[write-rules-wip-local]] instead.

**Why:** the Manifold store had grown to ~40 files by 2026-09-04, many of them single-session project snapshots that go stale within days, forcing frequent consolidation passes. The write step does the filtering so consolidation is rare.

**Before the write.**

1. `global/` and `MEMORY.md` are files in a git repo that other people pull. Check `git status` before editing, and never commit (see [[hard-rules]]). No mtime check is needed here; git shows another session's edit.
2. Merge into an existing hub before creating a file. The hubs are [[hard-rules]] and its sibling files [[expert-problem-solving]], [[consistency]], and [[formatting-rules]] (standing rules from the user), plus any topic hub listed in `MEMORY.md`. Read the hub first and add a short entry; do not duplicate a section that already covers the topic. Search the index for overlapping slugs before writing anything.
3. Create a new file only when all of these hold: it will still be true and useful in a month, no hub fits, and it needs more than about five lines to be usable. A one-line fact never gets its own file; it goes in a hub.
4. Feedback memories require an actual correction or an explicit "remember this" from the user. Do not infer a rule from a single preference expressed in passing; ask whether it is a standing rule before saving it.

**The write.**

5. Update rather than append. When a fact changes, edit the sentence in place and date the revision. Delete a memory that turned out wrong; don't leave a contradicting sibling.
6. Cap the index hook at one line. If the MEMORY.md line needs a second clause to explain the file, the file is probably two memories or belongs in a hub. Exception (2026-12-02): `MEMORY.md` carries one line per `global/` subfolder for the notes that are not ALWAYS APPLY; a folder line lists every note in that folder with a short task cue and may run long. A new note in such a folder is added to its folder line, not given a line of its own.

**After the write.** Name the new or changed files at the end of the task so the user can review and commit them.

Skills: `doghouse:add-working-rule` writes one rule at a time and has a tidy mode; `doghouse:memory-cleanup` runs only when the user asks for it by name.

**Retiring a global note** (ruled 2026-12-02; the old `memory-cleanup.sh` sweep is retired and nothing sweeps `global/` now). Remove its line from `MEMORY.md` and, in the same step, move the file to `_to_delete/` at the repo root, keeping its relative path (`_to_delete/memory/global/...`), and log it there. Never delete it: the user approves the `_to_delete/` list at the end of the task ([[hard-rules]]).

**Length check on every read or write.** Whenever you read or edit a memory file, note its size. Flag it to the user in one line at the end of the task if any of these hold: over ~60 lines or ~8 sections; two sections cover the same topic; it mixes tiers (hard rules alongside project state, or reference alongside feedback); or it holds entries superseded by a dated revision elsewhere in the same file. Say which file, which symptom, and whether the fix is revise (tighten in place), consolidate (fold into a hub), or split (one file is really two). Do not do the restructuring unprompted; the flag is the deliverable, the decision is the user's.

**Notes shared across the LINQX repos** (2026-12-07). Seven notes are the same in every LINQX repo that has a `memory/` folder: [[memory-write-gate]], [[write-rules-global]], [[write-rules-wip-local]], [[hard-rules]], [[formatting-rules]], [[expert-problem-solving]], and [[consistency]]. When one changes, make the same change in every repo's copy in the same task, and name the repos touched at the end. Manifold's copies of the write rules, hard rules, and formatting rules also carry Manifold-only hubs and history, so match those rule by rule; every other copy matches byte for byte. An eighth, [[tech-stack]] (`memory/global/platform/tech-stack.md`, 2026-12-08), is shared only between Manifold and the three framework repos (Manifold-Angular, Manifold-React, and Manifold-React-Native): edit it in Manifold first, then copy the shared part into each framework repo's note. A framework copy opens with a line naming its source and may end with a `This repo` section that Manifold's note does not have.

When in doubt, ask the user in one line at the end of the task rather than writing speculatively.
