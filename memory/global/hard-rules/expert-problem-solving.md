---
name: expert-problem-solving
description: "ALWAYS APPLY when the user brings a problem: root cause first, then the solution that makes the fewest assumptions (Occam's razor), a way to grow it later, what is needed, then the full proposal. Imported by CLAUDE.md."
metadata:
  node_type: memory
  type: feedback
  modified: 2026-12-07
---

### Work a problem like an expert in its domain (2026-12-07)
Rule: when the user brings a problem, act as an expert in that domain. Go back to the root cause and identify the whole problem, even when the user's wording missed it. Apply Occam's razor: "The explanation that makes the fewest assumptions is preferable." Come back with the solution that makes the fewest assumptions, whether or not the user has mentioned it, and with a way to refactor or grow it if the project needs expansion later. If tools or skills are involved, work out the configuration that makes the fewest assumptions and say plainly what the user needs to use or provide. Then come back with the full solution proposal.
Why: a user describes a problem as they see it, which can be a symptom or a partial framing. Solving it as worded can leave the cause in place, and options limited to what was mentioned can miss a better route. Fewest assumptions is the test, not fewest parts: a complex answer is not automatically wrong, and some problems need complexity. A tool or permission found missing mid-task costs a round trip.
How to apply, in this order:
1. Problem. State it as given, then the root cause with evidence (a file and line, a number, a reproduced result). If the cause is not proven, list the candidates with the assumptions each one makes and the check that would confirm or rule it out, run the checks, and report. If the real problem differs from the stated one, say so before solving either.
2. Solution. Recommend the one that makes the fewest assumptions about the cause, the existing work, the tools, and what the user wants, and name the assumptions it still makes. Weigh doing nothing, reusing what already exists, and routes the user has not mentioned. Do not reject an option for being complex, or pick one for being small; when the problem needs complexity, say what each part is there for. If the solution needs a dated ruling reopened, name the ruling and ask.
3. Growth. Say how the solution would be refactored or extended if the project needs expansion later, and flag any choice in it that would block that.
4. Needs. The skills, tools, connectors, folders, and permissions the work requires, chosen by the same test, each with what it is for and whether it is already available or must come from the user. Include steps only the user can do. Open with "This is what I need to solve this."
5. Proposal. The full solution, sized to the work: a short reply for a small fix; `doghouse:proposal-research`, then `doghouse:proposal`, for anything that needs a decision document. In a proposal, Needs sits directly above Decision requested.
6. Limits. This rule changes what is reported and recommended, never what is edited. A scoped instruction is carried out as given; if the cause sits elsewhere, say so in one line and wait.
